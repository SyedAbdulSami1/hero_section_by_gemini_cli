// Add event listener to the primary CTA button
const ctaPrimaryButton = document.querySelector('.cta-primary');

if (ctaPrimaryButton) {
    ctaPrimaryButton.addEventListener('click', () => {
        alert('Button clicked for demo');
    });
}
