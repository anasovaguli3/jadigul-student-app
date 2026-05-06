import { useApp } from '../context/AppContext';

const gradeColor = (g) => {
  if (g >= 86) return '#16a34a';
  if (g >= 71) return '#2563eb';
  if (g >= 55) return '#d97706';
  return '#dc2626';
};

const letterGrade = (g) => {
  if (g >= 91) return { l: 'A',  cls: 'badge-success' };
  if (g >= 86) return { l: 'A-', cls: 'badge-success' };
  if (g >= 81) return { l: 'B+', cls: 'badge-info' };
  if (g >= 76) return { l: 'B',  cls: 'badge-info' };
  if (g >= 71) return { l: 'B-', cls: 'badge-info' };
  if (g >= 66) return { l: 'C+', cls: 'badge-warning' };
  if (g >= 61) return { l: 'C',  cls: 'badge-warning' };
  if (g >= 55) return { l: 'D',  cls: 'badge-warning' };
  return { l: 'F', cls: 'badge-danger' };
};

export default function Grades() {
  const { t, darkMode, user } = useApp();

  const card  = darkMode ? '#1e293b' : '#ffffff';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  const grades  = user?.grades || [];
  const hasData = grades.some(g => g.grade > 0 || g.credits > 0);

  const gpa = grades.filter(g => g.grade > 0).length
    ? (grades.filter(g => g.grade > 0).reduce((s, g) => s + g.grade / 25, 0) / grades.filter(g => g.grade > 0).length).toFixed(2)
    : '0.00';
  const totalCredits = grades.reduce((s, g) => s + Number(g.credits || 0), 0);
  const debts        = grades.filter(g => g.hasDebt);

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.grades}</h1>

      {debts.length > 0 && (
        <div className="alert alert-danger">
          ⚠️ <strong>{t.academic_debt}:</strong> {debts.map(d => d.subject).join(', ')}
        </div>
      )}

      {/* Stats */}
      <div className="card-grid">
        <div className="stat-card" style={{ background: card, color }}>
          <div className="stat-icon" style={{ background: '#dbeafe' }}>📊</div>
          <div className="stat-info">
            <div className="stat-value" style={{ color: '#2563eb' }}>{hasData ? gpa : '—'}</div>
            <div className="stat-label">{t.gpa} (GPA)</div>
          </div>
        </div>
        <div className="stat-card" style={{ background: card, color }}>
          <div className="stat-icon" style={{ background: '#dcfce7' }}>✅</div>
          <div className="stat-info">
            <div className="stat-value" style={{ color: '#16a34a' }}>
              {grades.filter(g => !g.hasDebt && g.grade > 0).length}
            </div>
            <div className="stat-label">Muvaffaqiyatli fanlar</div>
          </div>
        </div>
        <div className="stat-card" style={{ background: card, color }}>
          <div className="stat-icon" style={{ background: '#fee2e2' }}>⚠️</div>
          <div className="stat-info">
            <div className="stat-value" style={{ color: '#dc2626' }}>{debts.length}</div>
            <div className="stat-label">{t.academic_debt}</div>
          </div>
        </div>
        <div className="stat-card" style={{ background: card, color }}>
          <div className="stat-icon" style={{ background: '#ede9fe' }}>📚</div>
          <div className="stat-info">
            <div className="stat-value" style={{ color: '#7c3aed' }}>{totalCredits || '—'}</div>
            <div className="stat-label">{t.credits}</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ background: card, color }}>
        <div className="card-title" style={{ marginBottom: 16 }}>📋 Fanlar va baholar</div>

        {grades.length === 0 ? (
          /* Baholar hali kiritilmagan */
          <div style={{ textAlign: 'center', padding: '40px 20px', color: muted }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
            <div style={{ fontSize: 16, fontWeight: 600, color }}>Baholar hali kiritilmagan</div>
            <div style={{ fontSize: 13, marginTop: 8, maxWidth: 320, margin: '8px auto 0' }}>
              Admin sizning kurs fanlaringizni va baholaringizni kiritgandan so'ng bu yerda ko'rinadi.
            </div>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th style={{ color: muted }}>Fan</th>
                  <th style={{ color: muted }}>Kredit</th>
                  <th style={{ color: muted }}>Ball</th>
                  <th style={{ color: muted }}>Baho</th>
                  <th style={{ color: muted }}>Davomad</th>
                  <th style={{ color: muted }}>Holat</th>
                </tr>
              </thead>
              <tbody>
                {grades.map((g, i) => {
                  const lg = letterGrade(g.grade);
                  return (
                    <tr key={i}>
                      <td style={{ fontWeight: 600, color }}>{g.subject}</td>
                      <td style={{ color: muted }}>{g.credits}</td>
                      <td>
                        <span style={{ fontWeight: 700, color: g.grade > 0 ? gradeColor(g.grade) : muted }}>
                          {g.grade > 0 ? g.grade : '—'}
                        </span>
                      </td>
                      <td>
                        {g.grade > 0
                          ? <span className={`badge ${lg.cls}`}>{lg.l}</span>
                          : <span style={{ color: muted, fontSize: 12 }}>—</span>
                        }
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div className="progress-bar" style={{ width: 60 }}>
                            <div className="progress-fill" style={{
                              width: `${g.attendance || 0}%`,
                              background: (g.attendance || 0) >= 80 ? '#16a34a' : '#dc2626'
                            }} />
                          </div>
                          <span style={{ fontSize: 12, color: muted }}>{g.attendance || 0}%</span>
                        </div>
                      </td>
                      <td>
                        {g.hasDebt
                          ? <span className="badge badge-danger">Qarzdorlik</span>
                          : g.grade > 0
                            ? <span className="badge badge-success">Yaxshi</span>
                            : <span className="badge badge-gray">Kutilmoqda</span>
                        }
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
