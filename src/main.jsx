import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown,
  ArrowUpRight,
  Heart,
  MessageCircle,
  FileText,
  Users,
  Sparkles,
  Trophy,
  TrendingDown,
  Eye,
  Menu,
  X,
  ChevronRight,
  Activity,
  Download,
  Info,
} from 'lucide-react';
import data from './data.json';
import './style.css';

const fmt = (n) => n.toLocaleString('ko-KR');
const pct = (
  ((data.growth.endScore - data.growth.startScore) / data.growth.startScore) *
  100
).toFixed(2);
const sections = ['overview', 'records', 'activity', 'growth', 'closing'];

function Metric({ icon: Icon, label, value, unit = '' }) {
  return (
    <div className="metric">
      <div className="metric-icon">
        <Icon size={19} />
      </div>
      <div>
        <div className="metric-value">
          {fmt(value)}
          <small>{unit}</small>
        </div>
        <div className="metric-label">{label}</div>
      </div>
    </div>
  );
}

function Bar({ label, value, max, unit = '', accent = false }) {
  return (
    <div className="bar-row">
      <div className="bar-head">
        <span>{label}</span>
        <b>
          {fmt(value)}
          {unit}
        </b>
      </div>
      <div className="bar-track">
        <div
          className={'bar-fill ' + (accent ? 'accent' : '')}
          style={{ width: `${Math.max(2, (value / max) * 100)}%` }}
        />
      </div>
    </div>
  );
}

function SectionNext({ label, onClick }) {
  return (
    <div className="section-next">
      <span>다음 내용도 확인해 보세요</span>
      <button onClick={onClick}>
        {label} <ChevronRight size={17} />
      </button>
    </div>
  );
}

function RecordCard({ title, icon: Icon, items, unit = '' }) {
  return (
    <article className="record-card">
      <div className="record-title">
        <span className="record-icon">
          <Icon size={18} />
        </span>
        <h3>{title}</h3>
      </div>
      <div className="record-list">
        {items.map((x, i) => (
          <div className="record-line" key={i}>
            <span className="rank">{x.rank === 1 ? '최고 기록' : '차순위 기록'}</span>
            <span className="period">집계 기간 · {x.period}</span>
            <strong>
              {fmt(x.value)}
              <small>{unit}</small>
            </strong>
          </div>
        ))}
      </div>
    </article>
  );
}

function App() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('overview');
  const [showMethod, setShowMethod] = useState(false);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActive(id);
    setMenu(false);
  };

  const nav = [
    ['overview', 'OVERVIEW', '한눈에 보기'],
    ['records', 'RECORDS', '올해의 기록'],
    ['activity', 'INSIGHT', '활동 분석'],
    ['growth', 'GROWTH', '성장률'],
  ];

  return (
    <div className="app">
      <header className="topbar">
        <a
          className="brand"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            go('top');
          }}
        >
          <span className="brand-mark">C</span>
          <span>
            CAFE<span className="brand-muted">RECAP</span>
          </span>
        </a>
        <nav>
          {nav.map((n) => (
            <button
              className={active === n[0] ? 'selected' : ''}
              onClick={() => go(n[0])}
              key={n[0]}
            >
              {n[1]}
            </button>
          ))}
        </nav>
        <button
          className="menu-btn"
          onClick={() => setMenu(!menu)}
          aria-label="메뉴"
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>

      {menu && (
        <div className="mobile-nav">
          {nav.map((n) => (
            <button onClick={() => go(n[0])} key={n[0]}>
              {n[2]} <ChevronRight size={16} />
            </button>
          ))}
        </div>
      )}

      <main id="top">
        <section className="hero">
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
          <div className="hero-content">
            <div className="eyebrow">
              <span className="pulse" /> YEAR IN REVIEW · {data.year}
            </div>
            <h1>
              우리의 시간이
              <br />
              <em>숫자가 되다.</em>
            </h1>
            <p className="hero-desc">
              함께 쓰고, 이야기하고, 반응했던 순간들.
              <br />
              2026년 카페의 기록을 돌아봅니다.
            </p>
            <button className="primary-btn" onClick={() => go('overview')}>
              리캡 시작하기 <ArrowDown size={17} />
            </button>
          </div>
          <div className="hero-side">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="hero-stats">
              <span>2026</span>
              <strong>RECAP</strong>
              <small>OUR COMMUNITY, OUR STORY</small>
            </div>
            <div className="floating f1">
              <Heart size={16} fill="currentColor" /> 57,306
            </div>
            <div className="floating f2">
              <MessageCircle size={16} /> 31,897
            </div>
            <div className="floating f3">
              <Users size={16} /> 1,279
            </div>
          </div>
          <div className="hero-bottom">
            <span>ANNUAL COMMUNITY REPORT</span>
            <span>01 — 05</span>
          </div>
        </section>

        <section className="section overview" id="overview">
          <div className="section-kicker">01 / OVERVIEW</div>
          <div className="section-heading">
            <div>
              <h2>
                숫자로 보는
                <br />
                <em>우리의 한 해</em>
              </h2>
            </div>
            <p>
              2026년 한 해 동안 카페에 쌓인
              <br />
              활동의 흔적을 모았습니다.
            </p>
          </div>
          <div className="metrics-grid">
            <Metric
              icon={FileText}
              label="전체 게시글"
              value={data.totals.posts}
              unit="개"
            />
            <Metric
              icon={MessageCircle}
              label="전체 댓글"
              value={data.totals.comments}
              unit="개"
            />
            <Metric
              icon={Heart}
              label="전체 좋아요"
              value={data.totals.likes}
              unit="개"
            />
            <Metric
              icon={Users}
              label="전체 가입 회원"
              value={data.totals.members}
              unit="명"
            />
          </div>
          <div className="overview-note">
            <Sparkles size={18} />
            <span>
              게시글과 댓글, 좋아요로 이어진 참여가 카페의 한 해를 만들었습니다.
            </span>
          </div>
          <SectionNext label="올해의 기록 보기" onClick={() => go('records')} />
        </section>

        <section className="section records-section" id="records">
          <div className="section-kicker">02 / HALL OF RECORDS</div>
          <div className="section-heading">
            <div>
              <h2>
                가장 뜨거웠던
                <br />
                <em>그 순간의 기록</em>
              </h2>
            </div>
            <p>
              각 지표의 최고 기록과 그다음 기록을
              <br />
              집계 기간과 함께 정리했습니다.
            </p>
          </div>
          <div className="record-highlight">
            <div className="trophy-wrap">
              <Trophy size={28} />
            </div>
            <div>
              <span className="mini-label">TOP ACTIVITY SCORE</span>
              <strong>
                19,508<span>점</span>
              </strong>
              <p>3월 1일 – 15일 · 올해 최고 활동점수</p>
            </div>
            <div className="highlight-side">
              최고 기록 당시 카페 등급
              <br />
              <b className="grade-label">가지 4단계</b>
            </div>
          </div>

          <div className="records-grid">
            <RecordCard
              title="게시글 작성"
              icon={FileText}
              items={data.records.posts}
              unit="개"
            />
            <RecordCard
              title="게시글 작성 인원"
              icon={Users}
              items={data.records.postAuthors}
              unit="명"
            />
            <RecordCard
              title="댓글 작성"
              icon={MessageCircle}
              items={data.records.comments}
              unit="개"
            />
            <RecordCard
              title="댓글 참여 인원"
              icon={Users}
              items={data.records.commentAuthors}
              unit="명"
            />
            <RecordCard
              title="좋아요"
              icon={Heart}
              items={data.records.likes}
              unit="개"
            />
            <RecordCard
              title="좋아요 참여 인원"
              icon={Heart}
              items={data.records.likeAuthors}
              unit="명"
            />
            <RecordCard
              title="신규 가입 회원"
              icon={Users}
              items={data.records.newMembers}
              unit="명"
            />
            <RecordCard
              title="게시글 평균 조회 인원"
              icon={Eye}
              items={data.records.views}
              unit="명"
            />
          </div>

          <div className="board-stats">
            <div className="board-stats-heading">
              <div>
                <span className="mini-label">2026 BOARD ACTIVITY</span>
                <h3>게시판별 작성 현황</h3>
                <p>2026년에 각 게시판에 작성된 게시글 수입니다.</p>
              </div>
              <div className="board-total">
                <strong>{fmt(data.boardStats.total)}</strong>
                <span>집계 게시글</span>
              </div>
            </div>

            {['밑줄·방송', '콘텐츠·팬활동', '게시판·정보', '일상·소통'].map(
              (group) => (
                <div className="board-group" key={group}>
                  <h4>{group}</h4>
                  <div className="board-bars">
                    {data.boardStats.items
                      .filter((x) => x.group === group)
                      .map((item) => (
                        <div className="board-bar-row" key={item.name}>
                          <div className="board-bar-label">
                            <span>{item.name}</span>
                            <b>{fmt(item.count)}개</b>
                          </div>
                          <div className="board-bar-track">
                            <div
                              className="board-bar-fill"
                              style={{
                                width: `${
                                  (item.count /
                                    Math.max(
                                      ...data.boardStats.items.map(
                                        (x) => x.count
                                      )
                                    )) *
                                  100
                                }%`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )
            )}

            <div className="board-excluded">
              <strong>집계 제외 항목</strong>
              <p>{data.boardStats.excluded.join(' · ')}</p>
            </div>
          </div>
          <SectionNext label="활동 분석 보기" onClick={() => go('activity')} />
        </section>

        <section className="section insight-section" id="activity">
          <div className="section-kicker">03 / COMMUNITY INSIGHT</div>
          <div className="section-heading">
            <div>
              <h2>
                반응이 모일수록
                <br />
                <em>활동도 움직였다</em>
              </h2>
            </div>
            <p>
              좋아요와 활동점수 사이에서
              <br />
              발견한 의미 있는 연결고리.
            </p>
          </div>
          <div className="insight-panel">
            <div className="insight-copy">
              <span className="mini-label">REPORTED CORRELATION</span>
              <div className="big-percent">
                85<small>%</small>
              </div>
              <h3>좋아요와 활동점수의 연관성</h3>
              <p>
                제공된 분석 자료에서 두 지표는 85%의 연관성을 보였습니다.
                회원들의 반응이 활발했던 시기에 카페 활동점수도 함께 주목할
                만한 흐름을 보였습니다.
              </p>
              <button
                className="text-btn"
                onClick={() => setShowMethod(!showMethod)}
              >
                {showMethod ? '설명 닫기' : '분석 수치 안내'}{' '}
                <ChevronRight size={16} />
              </button>

            </div>
            <div className="correlation-visual">
              <div className="visual-grid" />
              <div className="line-chart">
                <svg
                  viewBox="0 0 460 250"
                  role="img"
                  aria-label="좋아요와 활동점수의 연관성을 상징하는 그래픽"
                >
                  <defs>
                    <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="#a78bfa" stopOpacity=".38" />
                      <stop offset="1" stopColor="#a78bfa" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M12 210 C65 195 70 150 118 165 S190 110 230 125 S300 62 342 82 S400 26 448 20 L448 240 L12 240Z"
                    fill="url(#area)"
                  />
                  <path
                    d="M12 210 C65 195 70 150 118 165 S190 110 230 125 S300 62 342 82 S400 26 448 20"
                    fill="none"
                    stroke="#b9a2ff"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="448"
                    cy="20"
                    r="6"
                    fill="#fff"
                    stroke="#b9a2ff"
                    strokeWidth="4"
                  />
                </svg>
              </div>
              <div className="chart-labels">
                <span>좋아요 반응</span>
                <span>활동점수</span>
              </div>
              <div className="chart-caption">
                CONNECTION BETWEEN ENGAGEMENT & ACTIVITY
              </div>
            </div>
          </div>
          <SectionNext label="1년간 성장기록 보기" onClick={() => go('growth')} />
        </section>

        <section className="section growth-section" id="growth">
          <div className="section-kicker">04 / YEARLY GROWTH</div>
          <div className="section-heading">
            <div>
              <h2>
                성장의 흐름은
                <br />
                <em>어땠을까요?</em>
              </h2>
            </div>
            <p>
              제공된 활동점수 기록을 바탕으로
              <br />
              1년간의 성장기록을 살펴봅니다.
            </p>
          </div>
          <div className="growth-card">
            <div className="growth-top">
              <div>
                <span className="mini-label">ACTIVITY SCORE CHANGE</span>
                <div className="decline">
                  {pct}
                  <small>%</small>
                </div>
                <p>연초 대비 활동점수 변화</p>
              </div>
              <div className="down-icon">
                <TrendingDown size={30} />
              </div>
            </div>

            <div className="yearly-chart-wrap">
                <div className="yearly-chart-heading">
                    <strong>1년간 활동점수 기록</strong>
                    <span>총 23회 기록 · 01/01 ~ 12/15</span>
                </div>
                <div className="yearly-chart">
                    <svg
                    viewBox="0 0 720 220"
                    role="img"
                    aria-label="1월 15일 활동점수 14,476점에서 마지막 기록 8,648점까지 23회 추이"
                    >
                    <defs>
                        <linearGradient id="growthLine" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0%" stopColor="#b9a2ff" />
                        <stop offset="100%" stopColor="#ff9baf" />
                        </linearGradient>
                        <linearGradient id="growthArea" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#b9a2ff" stopOpacity=".22" />
                        <stop offset="100%" stopColor="#b9a2ff" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M48 109 L76.36 116 L104.73 121 L133.09 112 L161.45 40 L189.82 100 L218.18 120 L246.55 185 L274.91 186 L303.27 128 L331.64 141 L360 183 L388.36 158 L416.73 152 L445.09 141 L473.45 128 L501.82 141 L530.18 147 L558.55 50 L586.91 144 L615.27 179 L643.64 185 L672 188 L672 198 L48 198 Z"
                        fill="url(#growthArea)"
                    />
                    <polyline
                        fill="none"
                        stroke="url(#growthLine)"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points="48,109 76.36,116 104.73,121 133.09,112 161.45,40 189.82,100 218.18,120 246.55,185 274.91,186 303.27,128 331.64,141 360,183 388.36,158 416.73,152 445.09,141 473.45,128 501.82,141 530.18,147 558.55,50 586.91,144 615.27,179 643.64,185 672,188"
                    />
                    <circle cx="48" cy="109" r="7" fill="#c9baff" stroke="#201d3a" strokeWidth="3.5" />
                    <circle cx="76.36" cy="116" r="3.5" fill="#c4afff" />
                    <circle cx="104.73" cy="121" r="3.5" fill="#c8b1ff" />
                    <circle cx="133.09" cy="112" r="3.5" fill="#ccb2ff" />
                    <circle cx="161.45" cy="40" r="6.5" fill="#fff" stroke="#c9baff" strokeWidth="3" />
                    <circle cx="189.82" cy="100" r="3.5" fill="#d4b3fc" />
                    <circle cx="218.18" cy="120" r="3.5" fill="#d8b3f9" />
                    <circle cx="246.55" cy="185" r="3.5" fill="#dcb2f6" />
                    <circle cx="274.91" cy="186" r="3.5" fill="#e0b2f2" />
                    <circle cx="303.27" cy="128" r="3.5" fill="#e4b1ee" />
                    <circle cx="331.64" cy="141" r="3.5" fill="#e8b0ea" />
                    <circle cx="360" cy="183" r="3.5" fill="#ecafe6" />
                    <circle cx="388.36" cy="158" r="3.5" fill="#efaee2" />
                    <circle cx="416.73" cy="152" r="3.5" fill="#f2addc" />
                    <circle cx="445.09" cy="141" r="3.5" fill="#f5acd7" />
                    <circle cx="473.45" cy="128" r="3.5" fill="#f8abd1" />
                    <circle cx="501.82" cy="141" r="3.5" fill="#faaacb" />
                    <circle cx="530.18" cy="147" r="3.5" fill="#fca8c5" />
                    <circle cx="558.55" cy="50" r="6" fill="#ffd0d8" stroke="#201d3a" strokeWidth="3" />
                    <circle cx="586.91" cy="144" r="3.5" fill="#fea4b8" />
                    <circle cx="615.27" cy="179" r="3.5" fill="#ffa1b2" />
                    <circle cx="643.64" cy="185" r="3.5" fill="#ff9ead" />
                    <circle cx="672" cy="188" r="7.5" fill="#ffb2c0" stroke="#201d3a" strokeWidth="3.5" />
                    <text x="48" y="90" fill="#e5dcff" fontSize="17" fontWeight="700">
                        14,476점
                    </text>
                    <text x="161.45" y="23" textAnchor="middle" fill="#e5dcff" fontSize="14" fontWeight="700">
                        최고 19,508점
                    </text>
                    <text x="558.55" y="33" textAnchor="middle" fill="#ffd0d8" fontSize="14" fontWeight="700">
                        18,741점
                    </text>
                    <text x="672" y="168" textAnchor="end" fill="#ffd0d8" fontSize="17" fontWeight="700">
                        8,648점
                    </text>
                    <path
                        d="M48 198 H672"
                        stroke="#ffffff"
                        strokeOpacity=".16"
                        strokeDasharray="4 7"
                    />
                    </svg>
                    <div className="yearly-chart-axis">
                    <span>01/01 ~ </span>
                    <span>12/15</span>
                    </div>
                </div>
                </div>


            <div className="comparison">
              <div className="compare-item">
                <span>{data.growth.startDate}</span>
                <strong>{fmt(data.growth.startScore)}</strong>
                <div className="compare-track">
                  <div style={{ width: '100%' }} />
                </div>
                <small>연초 기록</small>
              </div>
              <div className="compare-item end">
                <span>{data.growth.endLabel}</span>
                <strong>{fmt(data.growth.endScore)}</strong>
                <div className="compare-track">
                  <div
                    style={{
                      width: `${
                        (data.growth.endScore / data.growth.startScore) * 100
                      }%`,
                    }}
                  />
                </div>
                <small>마지막 기록</small>
              </div>
            </div>

            <div className="growth-foot">
              <span>14,476점 → 8,648점</span>
              <span>
                차이 {fmt(data.growth.startScore - data.growth.endScore)}점
              </span>
            </div>
          </div>
          <SectionNext label="마무리 보기" onClick={() => go('closing')} />
        </section>

        <section className="closing" id="closing">
          <div className="closing-glow" />
          <div className="section-kicker">05 / THE END, AND THE NEXT</div>
          <Sparkles size={28} className="closing-spark" />
          <h2>
            기록은 숫자로 남고,
            <br />
            <em>추억은 우리에게 남습니다.</em>
          </h2>
          <p>
            2026년 카페의 모든 순간을 함께 만든
            <br />
            회원 여러분께 감사드립니다.
          </p>
          <div className="closing-year">SEE YOU IN 2027</div>
          <button className="outline-btn" onClick={() => go('top')}>
            처음으로 돌아가기 <ArrowUpRight size={16} />
          </button>
        </section>
      </main>

      <footer>
        <span>© {data.year} CAFE RECAP</span>
        <span>MADE WITH COMMUNITY DATA</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
