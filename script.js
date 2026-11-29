document.getElementById('year').textContent = new Date().getFullYear();

const copyButton = document.getElementById('copyBank');
if (copyButton) {
  copyButton.addEventListener('click', async () => {
    const details = 'Bank: FNB\\nAccount name: JASAMA TRADING PTY.LTD\\nAccount number: 63078471265';
    const status = document.getElementById('copyStatus');
    try {
      await navigator.clipboard.writeText(details);
      status.textContent = 'Account details copied.';
    } catch (error) {
      status.textContent = 'Please copy the account details shown above manually.';
    }
  });
}