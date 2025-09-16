document.getElementById('studentForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const std = document.getElementById('std').value.trim();
  const result = document.getElementById('result');

  result.textContent = 'Submitting...';

  try {
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, std })
    });

    const data = await res.json();
    if (res.ok) {
      result.textContent = 'Submitted successfully ✅';
      e.target.reset();
    } else {
      result.textContent = data.error || 'Failed to submit ❌';
    }
  } catch (err) {
    console.error(err);
    result.textContent = 'Network error ❌';
  }
});
