function analyze() {
  const text = document.getElementById('textInput').value;
  const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  const chars = text.length;
  const charsNoSpace = text.replace(/\s/g, '').length;
  const sentences = text.trim() === '' ? 0 : (text.match(/[.!?]+/g) || []).length;
  const paragraphs = text.trim() === '' ? 0 : text.split(/\n\s*\n/).filter(p => p.trim()).length;
  const readTime = words === 0 ? '0 min' : (words < 200 ? '< 1 min' : `${Math.ceil(words / 200)} min`);

  document.getElementById('words').textContent = words;
  document.getElementById('chars').textContent = chars;
  document.getElementById('charsNoSpace').textContent = charsNoSpace;
  document.getElementById('sentences').textContent = sentences;
  document.getElementById('paragraphs').textContent = paragraphs;
  document.getElementById('readTime').textContent = readTime;

  const stopWords = new Set(['the','a','an','and','or','but','in','on','at','to','for','of','with','is','are','was','were','it','i','you','he','she','they','we','this','that','be','have','has','had','do','does','did','will','would','can','could','as','from','by','not','if','so','my','your','his','her','our','its','up','out','about','into','than','then','there','what','which','who','when','where','how']);
  if (text.trim()) {
    const freq = {};
    text.toLowerCase().match(/\b[a-z]{3,}\b/g)?.forEach(w => {
      if (!stopWords.has(w)) freq[w] = (freq[w] || 0) + 1;
    });
    const top = Object.entries(freq).sort((a,b) => b[1]-a[1]).slice(0, 10);
    document.getElementById('topWords').innerHTML = top.map(([w,c]) =>
      `<span class="word-tag">${w} (${c})</span>`).join('');
  } else {
    document.getElementById('topWords').innerHTML = '<span style="color:#aaa;font-size:0.85rem">No text yet</span>';
  }
}

function clearText() {
  if (document.getElementById('textInput').value && !confirm('Clear all text?')) return;
  document.getElementById('textInput').value = '';
  document.getElementById('replaceResult').textContent = '';
  analyze();
}

function copyText() {
  const text = document.getElementById('textInput').value;
  if (!text) return;
  navigator.clipboard.writeText(text).then(() => alert('Text copied!'));
}

function openFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    document.getElementById('textInput').value = e.target.result;
    analyze();
  };
  reader.readAsText(file);
}

function searchReplace() {
  const search = document.getElementById('searchInput').value;
  if (!search) return;
  const replace = document.getElementById('replaceInput').value;
  const textarea = document.getElementById('textInput');
  const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const count = (textarea.value.match(new RegExp(escaped, 'gi')) || []).length;
  if (count === 0) {
    document.getElementById('replaceResult').textContent = 'No matches found.';
    return;
  }
  textarea.value = textarea.value.replace(new RegExp(escaped, 'gi'), replace);
  document.getElementById('replaceResult').textContent = `Replaced ${count} occurrence(s).`;
  analyze();
}

analyze();
