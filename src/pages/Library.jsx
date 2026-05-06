import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { libraryBooks as initialBooks } from '../data/mockData';

const BORROWED_KEY  = (email) => `campus_lib_borrowed_${email}`;
const REVIEWS_KEY   = 'campus_lib_reviews';
const BOOKS_KEY     = 'campus_lib_books';

const getBooks    = ()        => JSON.parse(localStorage.getItem(BOOKS_KEY) || 'null') || initialBooks;
const saveBooks   = (books)   => localStorage.setItem(BOOKS_KEY, JSON.stringify(books));
const getBorrowed = (email)   => JSON.parse(localStorage.getItem(BORROWED_KEY(email)) || 'null');
const saveBorrowed = (email, b) => {
  if (b) localStorage.setItem(BORROWED_KEY(email), JSON.stringify(b));
  else    localStorage.removeItem(BORROWED_KEY(email));
};
const getReviews  = ()        => JSON.parse(localStorage.getItem(REVIEWS_KEY) || '[]');
const saveReviews = (r)       => localStorage.setItem(REVIEWS_KEY, JSON.stringify(r));

const avgRating = (bookId) => {
  const reviews = getReviews().filter(r => r.bookId === bookId);
  if (!reviews.length) return null;
  return (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
};

const StarRow = ({ value, onChange, readonly }) => (
  <div style={{ display: 'flex', gap: 3 }}>
    {[1,2,3,4,5].map(s => (
      <span key={s}
        onClick={() => !readonly && onChange && onChange(s)}
        style={{ fontSize: readonly ? 14 : 22, cursor: readonly ? 'default' : 'pointer', color: s <= value ? '#f59e0b' : '#cbd5e1' }}>
        ★
      </span>
    ))}
  </div>
);

export default function Library() {
  const { t, darkMode, user } = useApp();

  const [books,    setBooks]    = useState(getBooks);
  const [borrowed, setBorrowed] = useState(() => getBorrowed(user?.email));
  const [search,   setSearch]   = useState('');
  const [alert,    setAlert]    = useState(null);
  const [tab,      setTab]      = useState('books'); // 'books' | 'myborrow' | 'reviews'

  // Review modal
  const [reviewBook,  setReviewBook]  = useState(null);
  const [starValue,   setStarValue]   = useState(5);
  const [comment,     setComment]     = useState('');
  const [allReviews,  setAllReviews]  = useState(getReviews);

  // Detail expand
  const [expanded, setExpanded] = useState(null);

  const card  = darkMode ? '#1e293b' : '#ffffff';
  const sub   = darkMode ? '#0f172a' : '#f8fafc';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  const flash = (msg, type = 'success') => {
    setAlert({ msg, type });
    setTimeout(() => setAlert(null), 3000);
  };

  // Kitob olish (faqat 1 ta)
  const handleBorrow = (book) => {
    if (borrowed) {
      flash('Avval qo\'lingizdagi kitobni topshiring!', 'error'); return;
    }
    if (book.available === 0) return;
    const entry = { bookId: book.id, title: book.title, author: book.author, date: new Date().toLocaleDateString('uz-UZ') };
    saveBorrowed(user?.email, entry);
    setBorrowed(entry);
    const updated = books.map(b => b.id === book.id ? { ...b, available: b.available - 1 } : b);
    saveBooks(updated);
    setBooks(updated);
    flash(`"${book.title}" kitob olindi! Kutubxona stoliga boring.`);
  };

  // Kitobni qaytarish
  const handleReturn = () => {
    if (!borrowed) return;
    const updated = books.map(b => b.id === borrowed.bookId ? { ...b, available: b.available + 1 } : b);
    saveBooks(updated);
    setBooks(updated);
    // Review modal ochish
    const book = books.find(b => b.id === borrowed.bookId);
    setReviewBook(book || { id: borrowed.bookId, title: borrowed.title });
    setStarValue(5);
    setComment('');
    saveBorrowed(user?.email, null);
    setBorrowed(null);
  };

  // Sharh yuborish
  const handleReview = () => {
    if (!reviewBook) return;
    const alreadyReviewed = allReviews.some(r => r.bookId === reviewBook.id && r.userEmail === user?.email);
    const reviews = alreadyReviewed
      ? allReviews.map(r => (r.bookId === reviewBook.id && r.userEmail === user?.email) ? { ...r, rating: starValue, comment, date: new Date().toLocaleDateString('uz-UZ') } : r)
      : [...allReviews, { bookId: reviewBook.id, userEmail: user?.email, userName: user?.name || 'Talaba', rating: starValue, comment, date: new Date().toLocaleDateString('uz-UZ'), id: Date.now() }];
    saveReviews(reviews);
    setAllReviews(reviews);
    setReviewBook(null);
    flash('Sharhingiz qabul qilindi! Rahmat 🙏');
  };

  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.author.toLowerCase().includes(search.toLowerCase())
  );

  const bookColors = ['#2563eb','#7c3aed','#16a34a','#d97706','#dc2626','#0891b2'];

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.library}</h1>

      {alert && (
        <div className={`alert ${alert.type === 'error' ? 'alert-danger' : 'alert-success'}`}>
          {alert.type === 'error' ? '⚠️' : '✅'} {alert.msg}
        </div>
      )}

      {/* Olingan kitob banner */}
      {borrowed && (
        <div style={{ background: '#eff6ff', border: '2px solid #2563eb', borderRadius: 12, padding: '14px 20px', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div style={{ fontWeight: 700, color: '#1e40af', fontSize: 14 }}>📖 Hozir qo'lingizdagi kitob</div>
            <div style={{ color: '#1e293b', fontWeight: 600, marginTop: 4 }}>{borrowed.title}</div>
            <div style={{ color: '#64748b', fontSize: 12 }}>{borrowed.author} • Olingan: {borrowed.date}</div>
          </div>
          <button onClick={handleReturn}
            style={{ padding: '10px 20px', borderRadius: 8, background: '#2563eb', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14 }}>
            ↩️ Qaytarish
          </button>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {[
          { key: 'books',   label: `📚 Kitoblar (${books.length})` },
          { key: 'reviews', label: `⭐ Sharhlar (${allReviews.length})` },
        ].map(tp => (
          <button key={tp.key} onClick={() => setTab(tp.key)}
            className={`btn ${tab === tp.key ? 'btn-primary' : ''}`}
            style={tab !== tp.key ? { background: card, color, border: '1.5px solid rgba(128,128,128,0.2)' } : {}}>
            {tp.label}
          </button>
        ))}
      </div>

      {/* ===== KITOBLAR ===== */}
      {tab === 'books' && (
        <>
          {/* Search + Stats */}
          <div className="card" style={{ background: card, color, marginBottom: 16 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 200, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 8, border: '1.5px solid rgba(128,128,128,0.2)' }}>
                <span>🔍</span>
                <input
                  placeholder="Kitob nomi yoki muallif..."
                  value={search} onChange={e => setSearch(e.target.value)}
                  style={{ border: 'none', outline: 'none', background: 'transparent', color, fontSize: 14, flex: 1 }}
                />
              </div>
              <div style={{ display: 'flex', gap: 16, fontSize: 13, color: muted }}>
                <span>📚 Jami: {books.length}</span>
                <span>✅ Mavjud: {books.filter(b => b.available > 0).length}</span>
                {borrowed && <span style={{ color: '#2563eb', fontWeight: 600 }}>📖 Sizda: 1 ta</span>}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filtered.map((book, idx) => {
              const avg   = avgRating(book.id);
              const bookReviews = allReviews.filter(r => r.bookId === book.id);
              const isOpen = expanded === book.id;
              return (
                <div key={book.id} className="card" style={{ background: card, color, margin: 0, padding: 0, overflow: 'hidden' }}>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'center', padding: 16 }}>
                    {/* Kitob muqovasi — har biri o'z rangi */}
                    <div style={{
                      width: 56, height: 76, borderRadius: 8, flexShrink: 0,
                      background: `linear-gradient(135deg, ${bookColors[idx % bookColors.length]}, ${bookColors[(idx+2) % bookColors.length]})`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 26, color: 'white',
                    }}>📖</div>

                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 3 }}>{book.title}</div>
                      <div style={{ fontSize: 13, color: muted }}>✍️ {book.author}</div>
                      {avg && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                          <StarRow value={Math.round(avg)} readonly />
                          <span style={{ fontSize: 12, color: muted }}>{avg} ({bookReviews.length} sharh)</span>
                        </div>
                      )}
                    </div>

                    <div style={{ textAlign: 'center', minWidth: 80 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: book.available > 0 ? '#16a34a' : '#dc2626' }}>
                        {book.available}/{book.total}
                      </div>
                      <div style={{ fontSize: 11, color: muted, marginBottom: 8 }}>Mavjud</div>
                      <button
                        disabled={book.available === 0 || !!borrowed}
                        onClick={() => handleBorrow(book)}
                        style={{
                          padding: '6px 14px', borderRadius: 8, border: 'none', cursor: (book.available === 0 || !!borrowed) ? 'not-allowed' : 'pointer',
                          fontWeight: 600, fontSize: 12,
                          background: book.available > 0 && !borrowed ? '#2563eb' : '#f1f5f9',
                          color: book.available > 0 && !borrowed ? 'white' : '#94a3b8',
                        }}>
                        {book.available === 0 ? '❌ Mavjud emas' : borrowed ? '🔒 Band' : '📚 Olish'}
                      </button>
                    </div>

                    {bookReviews.length > 0 && (
                      <button onClick={() => setExpanded(isOpen ? null : book.id)}
                        style={{ padding: '6px 10px', borderRadius: 8, border: '1.5px solid rgba(128,128,128,0.2)', background: 'transparent', color: muted, cursor: 'pointer', fontSize: 12 }}>
                        {isOpen ? '▲' : '▼'} Sharhlar
                      </button>
                    )}
                  </div>

                  {/* Sharhlar expand */}
                  {isOpen && (
                    <div style={{ borderTop: '1px solid rgba(128,128,128,0.08)', padding: '12px 16px', background: sub }}>
                      {bookReviews.map(r => (
                        <div key={r.id} style={{ marginBottom: 10, paddingBottom: 10, borderBottom: '1px solid rgba(128,128,128,0.06)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: 600, fontSize: 13, color }}>{r.userName}</span>
                            <StarRow value={r.rating} readonly />
                          </div>
                          {r.comment && <div style={{ fontSize: 13, color: muted, marginTop: 4 }}>{r.comment}</div>}
                          <div style={{ fontSize: 11, color: muted, marginTop: 3 }}>{r.date}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {filtered.length === 0 && (
              <div className="card" style={{ background: card, color, textAlign: 'center', padding: 40 }}>
                <div style={{ fontSize: 40, marginBottom: 8 }}>🔍</div>
                <div style={{ color: muted }}>"{search}" bo'yicha kitob topilmadi</div>
              </div>
            )}
          </div>
        </>
      )}

      {/* ===== SHARHLAR ===== */}
      {tab === 'reviews' && (
        <div>
          {allReviews.length === 0 ? (
            <div className="card" style={{ background: card, color, textAlign: 'center', padding: '50px 20px' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>⭐</div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>Hali sharh yo'q</div>
              <div style={{ fontSize: 13, color: muted, marginTop: 6 }}>Kitob o'qib qaytarganingizdan so'ng baho bering</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {allReviews.map(r => {
                const book = books.find(b => b.id === r.bookId);
                return (
                  <div key={r.id} className="card" style={{ background: card, color, margin: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>{book?.title || 'Noma\'lum kitob'}</div>
                        <div style={{ fontSize: 12, color: muted }}>✍️ {book?.author}</div>
                      </div>
                      <StarRow value={r.rating} readonly />
                    </div>
                    {r.comment && <div style={{ fontSize: 14, color, margin: '8px 0' }}>"{r.comment}"</div>}
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 12, color: muted }}>
                      <span>👤 {r.userName}</span>
                      <span>•</span>
                      <span>{r.date}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ===== REVIEW MODAL ===== */}
      {reviewBook && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 500 }}>
          <div className="card" style={{ background: card, color, width: 420, maxWidth: '92vw', margin: 0, padding: 28 }}>
            <h3 style={{ marginBottom: 6, fontSize: 18 }}>📖 Kitob qaytarildi!</h3>
            <p style={{ fontSize: 13, color: muted, marginBottom: 20 }}>"{reviewBook.title}" — xohlasangiz baho bering:</p>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: muted, display: 'block', marginBottom: 8 }}>BAHO</label>
              <StarRow value={starValue} onChange={setStarValue} />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: muted, display: 'block', marginBottom: 8 }}>SHARH (ixtiyoriy)</label>
              <textarea
                value={comment} onChange={e => setComment(e.target.value)}
                rows={3} placeholder="Kitob haqida fikringiz..."
                style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1.5px solid rgba(128,128,128,0.2)', background: sub, color, resize: 'vertical', fontSize: 14 }}
              />
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={handleReview}
                style={{ flex: 1, padding: '10px', borderRadius: 8, background: '#2563eb', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
                ⭐ Yuborish
              </button>
              <button onClick={() => setReviewBook(null)}
                style={{ padding: '10px 20px', borderRadius: 8, background: sub, color, border: '1.5px solid rgba(128,128,128,0.2)', cursor: 'pointer' }}>
                O'tkazib yuborish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
