const copyStatus = document.querySelector('#copy-status');
document.querySelectorAll('[data-copy]').forEach((button) => {
  const label = button.querySelector('.copy-label');
  let resetLabel;

  button.addEventListener('click', async () => {
    clearTimeout(resetLabel);

    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.dataset.copied = '';
      label.textContent = 'Copied';
      copyStatus.textContent = 'Server address copied.';
    } catch {
      delete button.dataset.copied;
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(button.querySelector('.address'));
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = 'Copy selected text';
      copyStatus.textContent = 'Server address selected. Copy it with your keyboard or selection menu.';
    }

    resetLabel = setTimeout(() => {
      delete button.dataset.copied;
      label.textContent = 'Copy IP';
      copyStatus.textContent = '';
    }, 3000);
  });
});
