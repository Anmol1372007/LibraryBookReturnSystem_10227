// Fine rates per overdue day
const FINE_RATES = {
  circulating: 5,   // ₹5 per day
  reference: 10     // ₹10 per day (higher — reference books aren't meant to leave)
};

function calculateFine() {
  const title      = document.getElementById('bookTitle').value.trim();
  const issueDate  = document.getElementById('issueDate').value;
  const returnDate = document.getElementById('returnDate').value;
  const bookType   = document.querySelector('input[name="bookType"]:checked').value;
  const result     = document.getElementById('result');

  // Basic validation
  if (!title || !issueDate || !returnDate) {
    showResult('Please fill in all fields.', 'fine');
    return;
  }

  const issue  = new Date(issueDate);
  const ret    = new Date(returnDate);

  if (ret < issue) {
    showResult('Return date cannot be before issue date.', 'fine');
    return;
  }

  // Allowed borrowing period: 7 days for circulating, 1 day for reference
  const allowedDays = bookType === 'reference' ? 1 : 7;
  const msPerDay    = 1000 * 60 * 60 * 24;
  const totalDays   = Math.floor((ret - issue) / msPerDay);
  const overdueDays = Math.max(0, totalDays - allowedDays);

  if (overdueDays === 0) {
    showResult(`"${title}" returned on time. No fine.`, 'no-fine');
  } else {
    const rate = FINE_RATES[bookType];
    const fine = overdueDays * rate;
    showResult(
      `"${title}" is ${overdueDays} day(s) overdue.\nFine: ₹${fine} (₹${rate}/day for ${bookType} book)`,
      'fine'
    );
  }
}

function showResult(message, type) {
  const result = document.getElementById('result');
  result.textContent = message;
  result.className   = `result ${type}`;
}
