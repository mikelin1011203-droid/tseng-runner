/**
 * Initialize menu selection controls.
 *
 * @param {Object} options
 * @param {HTMLElement} options.teacherModeButton - Teacher mode button.
 * @param {HTMLElement} options.studentModeButton - Student mode button.
 * @param {HTMLElement} options.boyButton - Boy selection button.
 * @param {HTMLElement} options.girlButton - Girl selection button.
 * @param {Function} options.onSelectMode - Handles game mode selection.
 * @param {Function} options.onSelectStudentGender - Handles student gender selection.
 * @returns {Function} Cleanup function that removes all event listeners.
 */
export function initializeMenuControls({
    teacherModeButton,
    studentModeButton,
    boyButton,
    girlButton,
    onSelectMode,
    onSelectStudentGender
}) {
    const handleTeacherMode = () => onSelectMode('TEACHER');
    const handleStudentMode = () => onSelectMode('STUDENT');
    const handleBoy = () => onSelectStudentGender('BOY');
    const handleGirl = () => onSelectStudentGender('GIRL');

    teacherModeButton.addEventListener('click', handleTeacherMode);
    studentModeButton.addEventListener('click', handleStudentMode);
    boyButton.addEventListener('click', handleBoy);
    girlButton.addEventListener('click', handleGirl);

    return function cleanupMenuControls() {
        teacherModeButton.removeEventListener('click', handleTeacherMode);
        studentModeButton.removeEventListener('click', handleStudentMode);
        boyButton.removeEventListener('click', handleBoy);
        girlButton.removeEventListener('click', handleGirl);
    };
}
