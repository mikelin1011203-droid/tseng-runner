/**
 * Initialize keyboard controls for the game.
 *
 * @param {Object} options
 * @param {Function} options.getStatus - Returns the current game status.
 * @param {string} options.playingState - The status in which keyboard input is enabled.
 * @param {Function} options.onJump - Handles jump input.
 * @param {Function} options.onSlide - Handles slide input.
 * @param {Function} options.onSkill - Handles skill activation.
 * @returns {Function} Cleanup function that removes the keyboard listener.
 */
export function initializeKeyboardControls({
    getStatus,
    playingState,
    onJump,
    onSlide,
    onSkill
}) {
    function handleKeydown(event) {
        if (getStatus() !== playingState) return;

        if (
            event.code === 'Space' ||
            event.code === 'ArrowUp' ||
            event.code === 'KeyW'
        ) {
            event.preventDefault();
            onJump();
        } else if (
            event.code === 'ArrowDown' ||
            event.code === 'KeyS'
        ) {
            event.preventDefault();
            onSlide();
        } else if (
            event.code === 'KeyE' ||
            event.code === 'ShiftLeft' ||
            event.code === 'ShiftRight' ||
            (event.key === 'Shift' && event.code === '')
        ) {
            event.preventDefault();
            onSkill();
        }
    }

    window.addEventListener('keydown', handleKeydown);

    return function cleanupKeyboardControls() {
        window.removeEventListener('keydown', handleKeydown);
    };
}
