/**
 * Initialize pointer controls for the game.
 *
 * @param {Object} options
 * @param {HTMLElement} options.jumpButton - Jump button element.
 * @param {HTMLElement} options.slideButton - Slide button element.
 * @param {HTMLElement} options.skillButton - Skill button element.
 * @param {Function} options.onJump - Handles jump input.
 * @param {Function} options.onSlide - Handles slide input.
 * @param {Function} options.onSkill - Handles skill activation.
 * @returns {Function} Cleanup function that removes all pointer listeners.
 */
export function initializePointerControls({
    jumpButton,
    slideButton,
    skillButton,
    onJump,
    onSlide,
    onSkill
}) {
    const listenerOptions = { passive: false };

    jumpButton.addEventListener('touchstart', onJump, listenerOptions);
    jumpButton.addEventListener('mousedown', onJump);

    slideButton.addEventListener('touchstart', onSlide, listenerOptions);
    slideButton.addEventListener('mousedown', onSlide);

    skillButton.addEventListener('touchstart', onSkill, listenerOptions);
    skillButton.addEventListener('mousedown', onSkill);

    return function cleanupPointerControls() {
        jumpButton.removeEventListener('touchstart', onJump, listenerOptions);
        jumpButton.removeEventListener('mousedown', onJump);

        slideButton.removeEventListener('touchstart', onSlide, listenerOptions);
        slideButton.removeEventListener('mousedown', onSlide);

        skillButton.removeEventListener('touchstart', onSkill, listenerOptions);
        skillButton.removeEventListener('mousedown', onSkill);
    };
}
