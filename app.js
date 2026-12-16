const app = document.getElementById('app');
const STORAGE_KEY = 'goc-on-bai-generic-shtt-v1';
const GROUPS = { all: 'Tất cả chủ đề', shtt: 'Sở hữu trí tuệ', generic: 'Thuốc generic', nhan: 'Nhãn thuốc & cảnh giác dược' };
const CATEGORY_GROUP = { 'SỞ HỮU TRÍ TUỆ': 'shtt', 'THUỐC GENERIC': 'generic', 'NHÃN THUỐC': 'nhan' };
const CHAPTER_QUESTION_IDS = {
  bai2: ['q01','q02','q03','q04','q05','q06','q07','q08','q15','q16','q17','q18','q23','q43','q45'],
  bai3: ['q08','q09','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q43','q46','q47','q48','q49','q50']
};
const QUIZ_GROUPS = { ...GROUPS, bai2: 'Bài 2 · Quyền sở hữu trí tuệ', bai3: 'Bài 3 · Luật sở hữu trí tuệ' };
function questionsFor(group) { return QUESTIONS.filter(question => group === 'all' || question.group === group || question.chapter === group || CHAPTER_QUESTION_IDS[group]?.includes(question.id)); }
let lessonFilter = 'all';
let lessonSearch = '';
let quiz = null;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return { done: Array.isArray(saved.done) ? saved.done.filter(id => LESSONS.some(lesson => lesson.id === id)) : [], chapters: Array.isArray(saved.chapters) ? saved.chapters.filter(id => DETAILED_LESSONS.some(lesson => lesson.id === id)) : [], attempts: Number.isFinite(saved.attempts) ? saved.attempts : 0, correct: Number.isFinite(saved.correct) ? saved.correct : 0, last: LESSONS.some(lesson => lesson.id === saved.last) ? saved.last : '' };
  } catch {
    return { done: [], chapters: [], attempts: 0, correct: 0, last: '' };
  }
}
let progress = loadProgress();
function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); return true; } catch { return false; }
}
function esc(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function linkSource(source) {
  const [id, page] = source;
  return `<span class="source-citation">${esc(SOURCES[id].title)} · trang ${page}</span>`;
}
function relatedQuestionLink(question) {
  if (question.chapter && question.section) {
    const chapterId = question.chapter === 'bai2' ? 'bai-2' : 'bai-3';
    return `<a class="source-link" href="#chapter/${chapterId}/study-${esc(question.section)}">Ôn phần liên quan ↗</a>`;
  }
  if (quiz && (quiz.group === 'bai2' || quiz.group === 'bai3')) {
    const chapterId = quiz.group === 'bai2' ? 'bai-2' : 'bai-3';
    return `<a class="source-link" href="#chapter/${chapterId}">Ôn bài liên quan ↗</a>`;
  }
  const lesson = LESSONS.find(item => item.id === question.lesson);
  return lesson ? `<a class="source-link" href="#lesson/${lesson.id}">Ôn bài liên quan ↗</a>` : '';
}
function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function go(route) {
  if (location.hash === `#${route}`) render(); else location.hash = route;
}
function lessonRow(lesson, index) {
  const done = progress.done.includes(lesson.id);
  return `<a class="lesson-row" href="#lesson/${lesson.id}"><span class="lesson-number">${String(index + 1).padStart(2, '0')}</span><span class="lesson-copy"><strong>${esc(lesson.title)}</strong><small>${esc(lesson.description)} · ${lesson.minutes} phút ${done ? '· Đã học' : ''}</small></span><span class="row-arrow" aria-hidden="true">›</span></a>`;
}
function heroArt() {
  return `<svg class="hero-art" viewBox="0 0 520 340" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><circle cx="370" cy="171" r="145" fill="#244c3d"/><circle cx="370" cy="171" r="114" fill="none" stroke="#426b51" stroke-width="1"/><path d="M137 253c46-15 91-15 136 1 45-16 91-16 136-1v21c-45-15-91-15-136 1-45-16-90-16-136-1z" fill="#c9dbbc"/><path d="M137 174c48-15 92-12 136 5v75c-45-16-90-16-136-1z" fill="#edf1db"/><path d="M409 174c-48-15-92-12-136 5v75c45-16 91-16 136-1z" fill="#d5e3c7"/><path d="M273 179v75" stroke="#9fbea5" stroke-width="2"/><g stroke="#bacab3" stroke-width="2" stroke-linecap="round" opacity=".9"><path d="M156 191c37-8 67-5 99 6M156 205c37-8 67-5 99 6M156 219c37-8 67-5 99 6M292 197c32-11 62-14 99-6M292 211c32-11 62-14 99-6M292 225c32-11 62-14 99-6"/></g><path d="M358 89c0-22 17-38 38-38s38 16 38 38c0 16-8 23-17 33-5 6-6 10-6 15h-30c0-5-1-9-6-15-9-10-17-17-17-33z" fill="#efcf94"/><path d="M382 144h28M386 151h20M396 59v11M363 76l9 4M429 76l-9 4M373 53l7 8M419 53l-7 8" stroke="#e7bd79" stroke-width="3" stroke-linecap="round"/><path d="M396 102V83m0 19-9-9m9 9 9-9" fill="none" stroke="#af8b60" stroke-width="2" stroke-linecap="round"/><circle cx="195" cy="88" r="4" fill="#b9d3ac"/><path d="M467 178h20m-10-10v20M229 55h16m-8-8v16" stroke="#8db994" stroke-width="2" opacity=".7"/></svg>`;
}
function chapterCard(chapter) {
  const done = progress.chapters.includes(chapter.id);
  return `<a class="chapter-card" href="#chapter/${chapter.id}"><div class="chapter-top"><span class="chapter-index">BÀI ${chapter.number}</span><span class="chapter-status">${done ? '✓ ĐÃ HỌC' : `${chapter.sections.length} PHẦN`}</span></div><h3>${esc(chapter.title)}</h3><p>${esc(chapter.description)}</p><div class="chapter-footer"><span>${chapter.minutes} phút đọc · Có ví dụ và tự kiểm tra</span><strong>Vào bài học →</strong></div></a>`;
}
function emphasize(text) { return esc(text).replace(/\*\*([^*]+)\*\*/g, '<mark>$1</mark>'); }
function detailedBlock(block) {
  if (block.kind === 'text') return `<p class="study-paragraph">${emphasize(block.text)}</p>`;
  if (block.kind === 'list') return `<ul class="study-list">${block.items.map(item => `<li>${emphasize(item)}</li>`).join('')}</ul>`;
  if (block.kind === 'table') return `<div class="study-table-wrap" role="region" aria-label="Bảng so sánh, có thể cuộn ngang" tabindex="0"><table class="study-table"><thead><tr>${block.headers.map(value => `<th scope="col">${emphasize(value)}</th>`).join('')}</tr></thead><tbody>${block.rows.map(row => `<tr>${row.map((cell,index) => index === 0 ? `<th scope="row">${emphasize(cell)}</th>` : `<td>${emphasize(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if (block.kind === 'question') return `<details class="self-check"><summary>${esc(block.question)}</summary><p>${emphasize(block.answer)}</p></details>`;
  const labels = { important: 'CẦN NHỚ', tip: 'MẸO GHI NHỚ', trap: 'DỄ NHẦM', example: 'VÍ DỤ' };
  return `<div class="study-callout ${esc(block.kind)}"><span>${labels[block.kind] || 'GHI CHÚ'}</span><p>${emphasize(block.text)}</p></div>`;
}
function chapterPage(id) {
  const chapter = DETAILED_LESSONS.find(item => item.id === id);
  if (!chapter) return `${heading('KHÔNG TÌM THẤY','Bài học không tồn tại','Vui lòng quay lại danh sách bài học.')}<a class="secondary-button" href="#lessons">← Danh sách bài học</a>`;
  const done = progress.chapters.includes(id);
  const quizGroup = id === 'bai-2' ? 'bai2' : 'bai3';
  const next = DETAILED_LESSONS.find(item => item.id !== id);
  const toc = chapter.sections.map(section=>`<button type="button" data-jump="study-${esc(section.id)}">${esc(section.title)}</button>`).join('');
  return `<a class="back-link" href="#lessons">← Tất cả bài học</a>${heading('BÀI HỌC THEO GIÁO TRÌNH',esc(chapter.title),`${esc(chapter.description)} · ${chapter.minutes} phút đọc`)}<details class="mobile-toc"><summary>Mục lục bài học · ${chapter.sections.length} phần</summary><nav aria-label="Mục lục ${esc(chapter.title)}" class="toc-links">${toc}</nav></details><div class="reading-grid detailed-grid"><article class="article detailed-article"><div class="reading-intro"><span class="chapter-index">BÀI ${chapter.number} · ${chapter.sections.length} PHẦN</span><p>Các ý được tô sáng là từ khóa trọng tâm. Sau mỗi phần, xem ví dụ, mẹo nhớ và những điểm dễ nhầm.</p>${linkSource(chapter.source)}</div>${chapter.sections.map(section => `<section class="study-section" id="study-${esc(section.id)}" tabindex="-1"><div class="study-section-head"><h2>${esc(section.title)}</h2>${linkSource(['bai',section.page])}</div>${section.blocks.map(detailedBlock).join('')}</section>`).join('')}<div class="reading-actions"><button class="primary-button dark" data-chapter-complete="${id}">${done ? '✓ Đã hoàn thành bài học' : 'Đánh dấu đã học'}</button><a class="secondary-button" href="#quiz/${quizGroup}">Luyện tập bài này →</a><a class="secondary-button" href="#chapter/${next.id}">Đọc ${esc(next.title)} →</a></div></article><aside class="reading-aside chapter-toc"><div class="eyebrow">MỤC LỤC BÀI HỌC</div><p class="toc-description">Chọn một phần để đi nhanh đến nội dung.</p><nav aria-label="Mục lục ${esc(chapter.title)}" class="toc-links">${toc}</nav><a class="primary-button dark toc-quiz" href="#quiz/${quizGroup}">Luyện tập bài này →</a></aside></div>`;
}
function home() {
  const completed = progress.chapters.length;
  const next = DETAILED_LESSONS.find(lesson => !progress.chapters.includes(lesson.id)) || DETAILED_LESSONS[0];
  const percent = Math.round(completed / DETAILED_LESSONS.length * 100);
  return `<section class="hero"><div class="hero-copy"><span class="eyebrow light">MỘT CHÚT MỖI NGÀY, VỮNG VÀNG MỖI BÀI</span><h1>Ôn tập thông minh.<br><em>Tự tin làm bài.</em></h1><p>Học chi tiết theo hai bài trong giáo trình, nắm kiến thức trọng tâm và luyện tập theo từng chủ đề.</p><a class="primary-button" href="#chapter/${next.id}">${completed ? 'Tiếp tục học' : 'Bắt đầu học'} <span class="button-arrow">→</span></a></div>${heroArt()}</section>
    <div class="dashboard-meta"><div class="meta-item"><strong>02</strong><span>bài học theo giáo trình</span></div><div class="meta-item"><strong>${QUESTIONS.length}</strong><span>câu tự luyện</span></div><div class="meta-item"><strong>${Object.keys(SOURCES).length}</strong><span>nguồn tham khảo</span></div></div>
    <div class="home-grid"><section><div class="section-header"><div><span class="eyebrow">THEO ĐÚNG GIÁO TRÌNH</span><h2>Hai bài học trọng tâm</h2><p>Giải thích chi tiết, kèm ví dụ và mẹo ghi nhớ.</p></div><a class="text-link" href="#lessons">Xem bài học →</a></div><div class="chapter-stack">${DETAILED_LESSONS.map(chapterCard).join('')}</div></section>
    <aside><div class="section-header"><div><span class="eyebrow">MỖI NGÀY MỘT CHÚT</span><h2>Góc học tập</h2><p>Theo dõi hành trình của bạn.</p></div></div><div class="progress-card"><div class="progress-head"><strong>Tiến độ hai bài học</strong><span>${completed}/${DETAILED_LESSONS.length}</span></div><div class="progress-track" role="progressbar" aria-label="Tiến độ bài học" aria-valuemin="0" aria-valuemax="${DETAILED_LESSONS.length}" aria-valuenow="${completed}"><div class="progress-fill" style="width:${percent}%"></div></div><p>${completed ? `Bạn đã hoàn thành ${percent}% lộ trình. Cứ giữ nhịp nhé!` : 'Đánh dấu hoàn thành sau mỗi bài để theo dõi tiến độ.'}</p></div><div class="tip-card"><span class="eyebrow">✳ &nbsp; MẸO NHỚ NHANH</span><h3>Hiểu trước,<br>nhớ sau.</h3><p>Phân biệt sáng chế và kiểu dáng bằng một câu thật ngắn.</p><a class="text-link" href="#tips">Xem mẹo ghi nhớ →</a></div></aside></div>
    <section class="home-bottom"><div class="section-header"><div><span class="eyebrow">CHỌN NỘI DUNG</span><h2>Hôm nay bạn muốn ôn gì?</h2></div></div><div class="topic-grid"><a class="topic-card" href="#lessons/shtt"><span class="topic-symbol">01</span><span><strong>Sở hữu trí tuệ</strong><small>Quyền, đối tượng, thời hạn</small></span><span class="row-arrow">›</span></a><a class="topic-card" href="#lessons/generic"><span class="topic-symbol">02</span><span><strong>Thuốc generic</strong><small>Thuốc và các pha nghiên cứu</small></span><span class="row-arrow">›</span></a><a class="topic-card" href="#lessons/nhan"><span class="topic-symbol">03</span><span><strong>Nhãn &amp; an toàn thuốc</strong><small>Bao bì, cảnh giác dược</small></span><span class="row-arrow">›</span></a></div></section>`;
}
function heading(kicker, title, description) { return `<div class="page-heading"><span class="eyebrow">${kicker}</span><h1>${title}</h1><p>${description}</p></div>`; }
function lessonCatalog() {
  const words = lessonSearch.trim().toLocaleLowerCase('vi');
  const shown = LESSONS.filter(lesson => (lessonFilter === 'all' || CATEGORY_GROUP[lesson.category] === lessonFilter) && `${lesson.title} ${lesson.description} ${lesson.category}`.toLocaleLowerCase('vi').includes(words));
  return `${heading('LỘ TRÌNH CỦA BẠN','Bài học','Học theo đúng hai bài trong tài liệu chính; phía dưới là các chuyên đề bổ trợ để ôn nhanh.')}<div class="section-header"><div><span class="eyebrow">GIÁO TRÌNH CHÍNH</span><h2>Hai bài học chi tiết</h2><p>Giải thích, ví dụ, mẹo ghi nhớ và câu hỏi tự kiểm tra.</p></div></div><div class="chapter-catalog">${DETAILED_LESSONS.map(chapterCard).join('')}</div><div class="section-header supplementary-heading"><div><span class="eyebrow">ÔN THÊM THEO CHỦ ĐỀ</span><h2>Chuyên đề bổ trợ</h2><p>Tìm nhanh phần kiến thức liên quan từ các bộ đề.</p></div></div><div class="controls">${Object.entries(GROUPS).map(([id,label]) => `<button class="filter ${lessonFilter===id?'active':''}" data-filter="${id}" aria-pressed="${lessonFilter===id}">${esc(label)}</button>`).join('')}<input class="search-input" type="search" id="lesson-search" placeholder="Tìm chuyên đề..." value="${esc(lessonSearch)}" aria-label="Tìm bài học"></div><div class="catalog-grid">${shown.length ? shown.map(lesson => `<a class="catalog-card" href="#lesson/${lesson.id}"><div class="catalog-top"><span class="chapter-tag">${esc(lesson.category)}</span>${progress.done.includes(lesson.id) ? '<span class="done-tag">✓ Đã học</span>' : ''}</div><h2>${esc(lesson.title)}</h2><p>${esc(lesson.description)}</p><div class="catalog-foot"><span>${lesson.minutes} phút đọc</span><span>Vào chuyên đề →</span></div></a>`).join('') : '<div class="empty">Chưa tìm thấy chuyên đề phù hợp. Hãy thử từ khóa hoặc chủ đề khác.</div>'}</div>`;
}
function lessonPage(id) {
  const lesson = LESSONS.find(item => item.id === id);
  if (!lesson) return `${heading('KHÔNG TÌM THẤY','Bài học không tồn tại','Vui lòng quay lại danh sách bài học.')}<a class="secondary-button" href="#lessons">← Danh sách bài học</a>`;
  progress.last = id; saveProgress();
  const done = progress.done.includes(id);
  const idx = LESSONS.findIndex(item => item.id === id);
  const next = LESSONS[(idx+1)%LESSONS.length];
  return `<a class="back-link" href="#lessons">← Tất cả bài học</a>${heading(esc(lesson.category),esc(lesson.title),`${esc(lesson.description)} · ${lesson.minutes} phút đọc`)}<div class="reading-grid"><article class="article">${lesson.sections.map(section => `<section class="article-section"><h2>${esc(section.title)}</h2><ul>${section.items.map(item => `<li>${esc(item)}</li>`).join('')}</ul></section>`).join('')}<div class="reading-actions"><button class="primary-button dark" data-complete="${id}">${done ? '✓ Đã hoàn thành' : 'Đánh dấu đã học'} </button><a class="secondary-button" href="#quiz/${CATEGORY_GROUP[lesson.category]}">Luyện câu hỏi →</a></div></article><aside class="reading-aside"><div class="aside-block"><div class="eyebrow">✳ &nbsp; MẸO GHI NHỚ</div><strong>${esc(lesson.tip)}</strong></div><div class="aside-block"><div class="eyebrow">ĐỪNG BỎ SÓT</div><p>${esc(lesson.caution)}</p></div><div class="aside-block"><div class="eyebrow">ĐỐI CHIẾU TÀI LIỆU</div><p>Đọc thêm phần liên quan trong tài liệu gốc.</p>${linkSource(lesson.source)}</div><div class="aside-actions"><a class="ghost-button" href="#lesson/${next.id}">Bài tiếp theo: ${esc(next.title)} →</a></div></aside></div>`;
}
function tipsPage() {
  return `${heading('GHI NHỚ CÓ HỆ THỐNG','Mẹo nhớ nhanh','Thẻ ghi nhớ theo từng phần của Bài 2 và Bài 3. Chọn thẻ để mở đúng nội dung cần ôn.')}<div class="tips-grid">${MEMORY_CARDS.map(card => `<a class="memory-card memory-${esc(card.chapter)}" href="#chapter/${esc(card.chapterId)}/study-${esc(card.section)}"><div class="eyebrow">${esc(card.number)} · ${esc(card.label)}</div><h2>${esc(card.title)}</h2><p>${emphasize(card.phrase)}</p><p>${esc(card.detail)}</p><span class="text-link">Mở phần liên quan →</span></a>`).join('')}</div>`;
}
function sourcesPage() {
  return `${heading('THƯ VIỆN','Nguồn tham khảo','Danh sách tài liệu dùng để biên soạn bài ôn; hãy đối chiếu với bộ tài liệu bạn đang có.')}<div class="note">Các bài học và câu tự luyện được biên soạn từ bộ tài liệu, không phải đáp án chính thức. PDF gốc không được đăng trên website công khai.</div><div class="source-list" style="margin-top:1.2rem">${Object.values(SOURCES).map(source => `<div class="source-item"><span class="source-icon" aria-hidden="true">PDF</span><span><strong>${esc(source.title)}</strong><small>${esc(source.detail)} · Tệp gốc không có trên website</small></span></div>`).join('')}</div>`;
}
function setupQuiz(group) {
  if (!QUIZ_GROUPS[group]) group = 'all';
  return `${heading('LUYỆN TẬP','Kiểm tra kiến thức','Chọn chủ đề rồi bắt đầu. Mỗi câu có giải thích và đường dẫn đến tài liệu liên quan.')}<div class="quiz-setup"><section class="quiz-panel"><h2>Tạo một lượt luyện tập</h2><p>Hệ thống sẽ chọn câu hỏi ngẫu nhiên. Bạn có thể làm lại bao nhiêu lần tùy thích.</p><form id="quiz-form"><label class="field-label" for="quiz-group">Chủ đề</label><select id="quiz-group">${Object.entries(QUIZ_GROUPS).map(([id,label])=>`<option value="${id}" ${id===group?'selected':''}>${esc(label)} · ${questionsFor(id).length} câu</option>`).join('')}</select><label class="field-label" for="quiz-count">Số câu</label><select id="quiz-count"><option value="10">10 câu</option><option value="20">20 câu (hoặc tối đa theo chủ đề)</option><option value="all">Tất cả câu trong chủ đề</option></select><button class="primary-button dark" type="submit">Bắt đầu luyện tập →</button></form></section><aside class="reading-aside"><div class="aside-block"><div class="eyebrow">TRƯỚC KHI BẮT ĐẦU</div><strong>Học từ mỗi câu trả lời</strong><p>Chọn một đáp án để xem giải thích ngay. Cuối lượt, bạn sẽ thấy các câu cần ôn lại.</p></div><div class="aside-block"><div class="eyebrow">TIẾN ĐỘ HIỆN TẠI</div><p>Đã trả lời ${progress.attempts} câu · ${progress.correct} lần trả lời đúng.</p></div></aside></div><div class="note" style="margin-top:1rem">Bộ câu hỏi được biên soạn lại để tự học; không phải đáp án chính thức của nhà trường.</div>`;
}
function startQuiz(group, count) {
  const pool = questionsFor(group);
  const amount = count === 'all' ? pool.length : Math.min(Number(count), pool.length);
  if (!pool.length || !amount) return;
  quiz = { group, questions: shuffled(pool).slice(0, amount).map(q => ({ ...q, choices: shuffled(q.options.map((text, index) => ({text, original: index}))) })), index: 0, answers: [] };
  go('practice');
}
function quizPage() {
  if (!quiz) return setupQuiz('all');
  if (quiz.index >= quiz.questions.length) return quizResults();
  const question = quiz.questions[quiz.index];
  const answer = quiz.answers[quiz.index];
  const answered = answer !== undefined;
  const lesson = LESSONS.find(item => item.id === question.lesson);
  return `<a class="back-link" href="#quiz/${quiz.group}">← Kết thúc lượt này</a><div class="quiz-intro"><section class="quiz-panel"><div class="quiz-header"><span>${esc(GROUPS[question.group])}</span><span>CÂU ${quiz.index+1} / ${quiz.questions.length}</span></div><div class="progress-track" role="progressbar" aria-label="Tiến độ lượt luyện" aria-valuemin="0" aria-valuemax="${quiz.questions.length}" aria-valuenow="${quiz.index+1}"><div class="progress-fill" style="width:${(quiz.index+1)/quiz.questions.length*100}%"></div></div><h1 class="quiz-question">${esc(question.question)}</h1><div class="options">${question.choices.map((choice,index)=>{let state='';if(answered && choice.original===question.correct)state='correct';else if(answered && index===answer)state='wrong';return `<button class="option ${state}" data-answer="${index}" ${answered?'disabled':''}><span class="option-letter">${String.fromCharCode(65+index)}</span><span>${esc(choice.text)}</span></button>`}).join('')}</div>${answered?`<div class="feedback ${question.choices[answer].original===question.correct?'':'wrong'}" role="status"><strong>${question.choices[answer].original===question.correct?'✓ Chính xác':'Chưa chính xác'}</strong><p>${esc(question.explanation)}</p>${linkSource(question.source)} · ${relatedQuestionLink(question)}</div><div class="quiz-footer"><span class="chapter-tag">${quiz.index+1===quiz.questions.length?'ĐÃ ĐẾN CÂU CUỐI':'TIẾP TỤC NHÉ'}</span><button class="primary-button dark" data-next-question>${quiz.index+1===quiz.questions.length?'Xem kết quả':'Câu tiếp theo'} →</button></div>`:''}</section></div>`;
}
function quizResults() {
  const correct = quiz.answers.filter((answer,index) => quiz.questions[index].choices[answer].original === quiz.questions[index].correct).length;
  const wrong = quiz.questions.filter((question,index) => question.choices[quiz.answers[index]].original !== question.correct);
  return `${heading('HOÀN THÀNH LƯỢT LUYỆN','Hoàn thành lượt luyện.','Xem lại những ý còn nhầm để lần sau tự tin hơn.')}<div class="quiz-intro"><section class="results-panel"><span class="eyebrow">KẾT QUẢ CỦA BẠN</span><div class="score">${correct}<span style="color:#bccdbd;font-size:1.5rem"> / ${quiz.questions.length}</span></div><p>${wrong.length ? `Bạn đã trả lời đúng ${correct} câu. Có ${wrong.length} câu cần xem lại bên dưới.` : 'Bạn đã trả lời đúng tất cả câu trong lượt này.'}</p><div class="reading-actions"><button class="primary-button dark" data-retry>Ôn lại chủ đề →</button><a class="secondary-button" href="#lessons">Xem bài học</a></div>${wrong.length?`<div class="result-list">${wrong.map(question=>`<div class="result-item"><strong>${esc(question.question)}</strong><p>Đáp án đúng: ${esc(question.options[question.correct])}</p><p>${esc(question.explanation)}</p>${linkSource(question.source)} · ${relatedQuestionLink(question)}</div>`).join('')}</div>`:''}</section></div>`;
}
function render(keepScroll = false) {
  const parts = (location.hash.slice(1) || 'home').split('/');
  const route = parts[0];
  if (route === 'lessons' && GROUPS[parts[1]]) lessonFilter = parts[1];
  const nav = route === 'lesson' || route === 'chapter' ? 'lessons' : route === 'practice' ? 'quiz' : route;
  document.querySelectorAll('[data-nav]').forEach(link => { const active = link.dataset.nav===nav; link.classList.toggle('active',active); if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current'); });
  app.innerHTML = route==='home' ? home() : route==='lessons' ? lessonCatalog() : route==='lesson' ? lessonPage(parts[1]) : route==='chapter' ? chapterPage(parts[1]) : route==='tips' ? tipsPage() : route==='sources' ? sourcesPage() : route==='quiz' ? setupQuiz(parts[1] || 'all') : route==='practice' ? quizPage() : home();
  document.title = `${{home:'Tổng quan',lessons:'Bài học',lesson:'Bài học',chapter:'Bài học chi tiết',quiz:'Luyện tập',practice:'Luyện tập',tips:'Mẹo ghi nhớ',sources:'Nguồn tham khảo'}[route] || 'Tổng quan'} · Góc ôn bài`;
  if (!keepScroll) window.scrollTo(0,0);
  if (route === 'chapter' && parts[2]) document.getElementById(parts[2])?.scrollIntoView();
}

app.addEventListener('click', event => {
  const jump = event.target.closest('[data-jump]');
  if (jump) {
    const section = document.getElementById(jump.dataset.jump);
    if (section) { jump.closest('.mobile-toc')?.removeAttribute('open'); section.scrollIntoView({ behavior: 'smooth', block: 'start' }); section.focus({ preventScroll: true }); }
    return;
  }
  const chapterComplete = event.target.closest('[data-chapter-complete]');
  if (chapterComplete) {
    const id = chapterComplete.dataset.chapterComplete;
    progress.chapters = progress.chapters.includes(id) ? progress.chapters.filter(item => item !== id) : [...progress.chapters, id];
    const saved = saveProgress(); render(true);
    document.querySelector('[data-chapter-complete]')?.focus({ preventScroll: true });
    if (!saved) app.insertAdjacentHTML('afterbegin','<div class="note" role="status">Trình duyệt không cho phép lưu tiến độ. Hãy kiểm tra cài đặt lưu trữ.</div>');
    return;
  }
  const filter = event.target.closest('[data-filter]');
  if (filter) { lessonFilter = filter.dataset.filter; lessonSearch = document.getElementById('lesson-search')?.value || ''; if(location.hash.includes('/')) location.hash = 'lessons'; else render(true); return; }
  const complete = event.target.closest('[data-complete]');
  if (complete) {
    const id = complete.dataset.complete;
    progress.done = progress.done.includes(id) ? progress.done.filter(item => item !== id) : [...progress.done, id];
    const saved = saveProgress(); render(true);
    if (!saved) app.insertAdjacentHTML('afterbegin','<div class="note" role="status">Trình duyệt không cho phép lưu tiến độ. Hãy kiểm tra cài đặt lưu trữ.</div>');
    return;
  }
  const answer = event.target.closest('[data-answer]');
  if (answer && quiz && quiz.answers[quiz.index] === undefined) {
    const selected = Number(answer.dataset.answer); quiz.answers[quiz.index] = selected; progress.attempts++;
    if (quiz.questions[quiz.index].choices[selected].original === quiz.questions[quiz.index].correct) progress.correct++;
    saveProgress(); render(true); document.querySelector('[data-next-question]')?.focus(); return;
  }
  if (event.target.closest('[data-next-question]') && quiz) { quiz.index++; render(); return; }
  if (event.target.closest('[data-retry]') && quiz) { go(`quiz/${quiz.group}`); }
});
app.addEventListener('submit', event => {
  if (event.target.id === 'quiz-form') { event.preventDefault(); startQuiz(document.getElementById('quiz-group').value, document.getElementById('quiz-count').value); }
});
app.addEventListener('input', event => {
  if (event.target.id === 'lesson-search') {
    const position = event.target.selectionStart; lessonSearch = event.target.value; render(true);
    const input = document.getElementById('lesson-search'); input.focus(); input.setSelectionRange(position, position);
  }
});
window.addEventListener('hashchange', () => render());
render();
