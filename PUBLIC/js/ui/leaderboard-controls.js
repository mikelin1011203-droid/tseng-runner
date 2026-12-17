/**
 * Initialize leaderboard UI controls.
 *
 * @param {Object} options
 * @param {HTMLElement} [options.openButton] - Main game leaderboard button.
 * @param {HTMLElement} [options.gameoverButton] - Game over leaderboard button.
 * @param {HTMLElement} [options.closeButton] - Close leaderboard button.
 * @param {HTMLElement} [options.teacherTabButton] - Teacher leaderboard tab.
 * @param {HTMLElement} [options.studentTabButton] - Student leaderboard tab.
 * @param {HTMLElement} [options.retryCloudButton] - Retry cloud connection button.
 * @param {Function} options.onOpenLeaderboard - Opens the leaderboard.
 * @param {Function} options.onCloseLeaderboard - Closes the leaderboard.
 * @param {Function} options.onRetryCloudConnect - Retries cloud connection.
 * @returns {Function} Cleanup function that removes all event listeners.
 */
export function initializeLeaderboardControls({
    openButton,
    gameoverButton,
    closeButton,
    teacherTabButton,
    studentTabButton,
    retryCloudButton,
    onOpenLeaderboard,
    onCloseLeaderboard,
    onRetryCloudConnect
}) {
    const handleOpen = () => onOpenLeaderboard?.();
    const handleClose = () => onCloseLeaderboard?.();
    const handleTeacherTab = () => onOpenLeaderboard?.('TEACHER');
    const handleStudentTab = () => onOpenLeaderboard?.('STUDENT');
    const handleRetryCloud = () => onRetryCloudConnect?.();

    openButton?.addEventListener('click', handleOpen);
    gameoverButton?.addEventListener('click', handleOpen);
    closeButton?.addEventListener('click', handleClose);
    teacherTabButton?.addEventListener('click', handleTeacherTab);
    studentTabButton?.addEventListener('click', handleStudentTab);
    retryCloudButton?.addEventListener('click', handleRetryCloud);

    return function cleanupLeaderboardControls() {
        openButton?.removeEventListener('click', handleOpen);
        gameoverButton?.removeEventListener('click', handleOpen);
        closeButton?.removeEventListener('click', handleClose);
        teacherTabButton?.removeEventListener('click', handleTeacherTab);
        studentTabButton?.removeEventListener('click', handleStudentTab);
        retryCloudButton?.removeEventListener('click', handleRetryCloud);
    };
}
