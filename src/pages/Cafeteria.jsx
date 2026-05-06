import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { cafeteriaMenu } from '../data/mockData';

const ORDERS_KEY = (email) => `campus_orders_${email}`;

const getOrders  = (email) => JSON.parse(localStorage.getItem(ORDERS_KEY(email)) || '[]');
const saveOrders = (email, orders) => localStorage.setItem(ORDERS_KEY(email), JSON.stringify(orders));

// Taomlar soniga qarab yetkazish vaqti (daqiqa)
const calcDeliveryMin = (totalQty) => {
  if (totalQty <= 2) return 10;
  if (totalQty <= 5) return 15;
  if (totalQty <= 8) return 20;
  return 25;
};

// Qolgan vaqtni formatlash: "14:32"
const formatTimeLeft = (secondsLeft) => {
  const m = Math.floor(secondsLeft / 60);
  const s = secondsLeft % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

export default function Cafeteria() {
  const { t, darkMode, user } = useApp();
  const [meal,    setMeal]    = useState('lunch');
  const [cart,    setCart]    = useState({});
  const [ordered, setOrdered] = useState(null); // { minutes, qty }
  const [tab,     setTab]     = useState('menu');
  const [history, setHistory] = useState(() => getOrders(user?.email));
  const [, forceUpdate]       = useState(0); // sekundomer uchun re-render

  // Har sekund yangilanib turadi (pending buyurtmalar uchun)
  useEffect(() => {
    const hasPending = history.some(o => o.status === 'pending');
    if (!hasPending) return;
    const timer = setInterval(() => forceUpdate(n => n + 1), 1000);
    return () => clearInterval(timer);
  }, [history]);

  const card  = darkMode ? '#1e293b' : '#ffffff';
  const sub   = darkMode ? '#0f172a' : '#f8fafc';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  const meals = {
    breakfast: { label: '🌅 Nonushta', time: '07:30–09:30' },
    lunch:     { label: '☀️ Tushlik',  time: '12:00–14:00' },
    dinner:    { label: '🌙 Kechki',   time: '17:00–19:30' },
  };

  const items = cafeteriaMenu[meal] || [];

  const addToCart = (item) => {
    setCart(prev => ({ ...prev, [item.name]: (prev[item.name] || 0) + 1 }));
  };

  const removeFromCart = (name) => {
    setCart(prev => {
      const updated = { ...prev };
      if (updated[name] > 1) updated[name]--;
      else delete updated[name];
      return updated;
    });
  };

  const allItems = Object.values(cafeteriaMenu).flat();

  const total = Object.entries(cart).reduce((sum, [name, qty]) => {
    const item = allItems.find(i => i.name === name);
    return sum + (item?.price || 0) * qty;
  }, 0);

  const totalItems = Object.values(cart).reduce((s, n) => s + n, 0);

  const handleOrder = () => {
    if (!totalItems) return;
    const deliveryMin = calcDeliveryMin(totalItems);
    const orderItems = Object.entries(cart).map(([name, qty]) => {
      const item = allItems.find(i => i.name === name);
      return { name, qty, price: item?.price || 0, emoji: item?.emoji || '🍽️' };
    });
    const newOrder = {
      id: Date.now(),
      orderedAt: Date.now(),          // timestamp (ms)
      deliveryMin,                    // 10 / 15 / 20 / 25
      date: new Date().toLocaleString('uz-UZ'),
      meal: meals[meal].label,
      items: orderItems,
      total,
      status: 'pending',
    };
    const updated = [newOrder, ...history];
    setHistory(updated);
    saveOrders(user?.email, updated);
    setOrdered({ minutes: deliveryMin, qty: totalItems });
    setCart({});
    setTimeout(() => setOrdered(null), 5000);
  };

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.cafeteria}</h1>

      {ordered && (
        <div className="alert alert-success">
          ✅ Buyurtma qabul qilindi! {ordered.qty} ta taom — taxminan{' '}
          <strong>{ordered.minutes} daqiqa</strong> ichida yetkaziladi.
        </div>
      )}

      {/* Tab: Menu / Tarix */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {[
          { key: 'menu',    label: '🍽️ Menyu' },
          { key: 'history', label: `📋 Buyurtma tarixi${history.length ? ` (${history.length})` : ''}` },
        ].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`btn ${tab === t.key ? 'btn-primary' : ''}`}
            style={tab !== t.key ? { background: card, color, border: '1.5px solid rgba(128,128,128,0.2)' } : {}}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ===== MENYU ===== */}
      {tab === 'menu' && (
        <>
          {/* Ovqat turi tanlash */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
            {Object.entries(meals).map(([k, v]) => (
              <button key={k}
                className={`btn ${meal === k ? 'btn-primary' : ''}`}
                style={meal !== k ? { background: card, color, border: '1.5px solid rgba(128,128,128,0.2)' } : {}}
                onClick={() => setMeal(k)}>
                {v.label}
                <span style={{ marginLeft: 6, fontSize: 11, opacity: 0.7 }}>{v.time}</span>
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 16 }}>
            {/* Taomlar */}
            <div className="card" style={{ background: card, color }}>
              <div className="card-title" style={{ marginBottom: 16 }}>{meals[meal].label}</div>
              {items.map((item, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '12px 0',
                  borderBottom: i < items.length - 1 ? '1px solid rgba(128,128,128,0.08)' : 'none'
                }}>
                  {/* Har taomning o'z emojisi */}
                  <div style={{
                    width: 52, height: 52, borderRadius: 12,
                    background: sub, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: 28, flexShrink: 0
                  }}>
                    {item.emoji}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: muted }}>{item.calories} kkal</div>
                  </div>
                  <div style={{ fontWeight: 700, color: '#16a34a', fontSize: 14, minWidth: 90, textAlign: 'right' }}>
                    {item.price.toLocaleString()} so'm
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {cart[item.name] ? (
                      <>
                        <button onClick={() => removeFromCart(item.name)}
                          style={{ width: 30, height: 30, borderRadius: 8, background: '#fee2e2', color: '#dc2626', border: 'none', cursor: 'pointer', fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          −
                        </button>
                        <span style={{ fontWeight: 700, minWidth: 22, textAlign: 'center', color }}>{cart[item.name]}</span>
                      </>
                    ) : null}
                    <button onClick={() => addToCart(item)}
                      style={{ width: 30, height: 30, borderRadius: 8, background: '#2563eb', color: 'white', border: 'none', cursor: 'pointer', fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Savatcha */}
            <div>
              <div className="card" style={{ background: card, color, position: 'sticky', top: 80 }}>
                <div className="card-title" style={{ marginBottom: 16 }}>
                  🛒 Savatcha {totalItems > 0 && `(${totalItems})`}
                </div>
                {totalItems === 0 ? (
                  <div style={{ textAlign: 'center', padding: '20px 0', color: muted }}>
                    <div style={{ fontSize: 36, marginBottom: 8 }}>🍽️</div>
                    <div style={{ fontSize: 13 }}>Savatcha bo'sh</div>
                  </div>
                ) : (
                  <>
                    {Object.entries(cart).map(([name, qty]) => {
                      const item = allItems.find(i => i.name === name);
                      return (
                        <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', fontSize: 13, borderBottom: '1px solid rgba(128,128,128,0.08)' }}>
                          <span style={{ fontSize: 20 }}>{item?.emoji || '🍽️'}</span>
                          <span style={{ flex: 1, color }}>{name} × {qty}</span>
                          <span style={{ fontWeight: 600, color: '#16a34a' }}>
                            {((item?.price || 0) * qty).toLocaleString()}
                          </span>
                        </div>
                      );
                    })}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, paddingTop: 12, borderTop: '2px solid rgba(128,128,128,0.1)', fontWeight: 700 }}>
                      <span style={{ color }}>Jami:</span>
                      <span style={{ color: '#2563eb' }}>{total.toLocaleString()} so'm</span>
                    </div>
                    <button className="btn btn-primary btn-full" style={{ marginTop: 14 }} onClick={handleOrder}>
                      ✅ Buyurtma berish
                    </button>
                    <button className="btn btn-outline btn-full" style={{ marginTop: 8 }} onClick={() => setCart({})}>
                      Tozalash
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* ===== TARIX ===== */}
      {tab === 'history' && (
        <div>
          {history.length === 0 ? (
            <div className="card" style={{ background: card, color, textAlign: 'center', padding: '50px 20px' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🍽️</div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>Buyurtma tarixi bo'sh</div>
              <div style={{ fontSize: 13, color: muted, marginTop: 6 }}>Birinchi buyurtmangizni bering!</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {history.map(order => {
                // Qolgan sekundlar
                const elapsedSec  = Math.floor((Date.now() - (order.orderedAt || order.id)) / 1000);
                const totalSec    = (order.deliveryMin || 15) * 60;
                const leftSec     = Math.max(0, totalSec - elapsedSec);
                const isDelivered = leftSec === 0;

                return (
                  <div key={order.id} className="card" style={{ background: card, color, margin: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>{order.meal}</div>
                        <div style={{ fontSize: 12, color: muted, marginTop: 2 }}>🕐 {order.date}</div>
                        {order.deliveryMin && (
                          <div style={{ fontSize: 12, color: muted, marginTop: 1 }}>
                            📦 {order.items.reduce((s,i) => s + i.qty, 0)} ta taom • {order.deliveryMin} daqiqa
                          </div>
                        )}
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 700, color: '#16a34a', fontSize: 16, marginBottom: 4 }}>
                          {order.total.toLocaleString()} so'm
                        </div>
                        {isDelivered ? (
                          <span style={{ fontSize: 12, background: '#dcfce7', color: '#15803d', padding: '3px 10px', borderRadius: 10, fontWeight: 600 }}>
                            ✅ Yetkazildi
                          </span>
                        ) : (
                          <span style={{ fontSize: 12, background: '#fef9c3', color: '#854d0e', padding: '3px 10px', borderRadius: 10, fontWeight: 700 }}>
                            ⏱ {formatTimeLeft(leftSec)} qoldi
                          </span>
                        )}
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {order.items.map((item, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', background: sub, borderRadius: 8, fontSize: 13 }}>
                          <span style={{ fontSize: 18 }}>{item.emoji}</span>
                          <span style={{ color }}>{item.name}</span>
                          {item.qty > 1 && <span style={{ color: muted }}>×{item.qty}</span>}
                        </div>
                      ))}
                    </div>

                    {/* Progress bar */}
                    {!isDelivered && (
                      <div style={{ marginTop: 12 }}>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{
                            width: `${((totalSec - leftSec) / totalSec) * 100}%`,
                            background: 'linear-gradient(90deg, #2563eb, #16a34a)',
                          }} />
                        </div>
                        <div style={{ fontSize: 11, color: muted, marginTop: 4, textAlign: 'right' }}>
                          {Math.round(((totalSec - leftSec) / totalSec) * 100)}% tayyorlandi
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
