/**
 * Auth API functions — DISABLED (no-auth mode)
 */
export async function register() { return { success: false, message: "Authentication is disabled." }; }
export async function login() { return { success: false, message: "Authentication is disabled." }; }
export async function logout() { return { success: true }; }
export async function logoutAll() { return { success: true }; }
export async function getProfile() { return null; }
export async function forgotPassword() { return { success: true, message: "If that email exists, a reset link has been sent." }; }
export async function resetPassword() { return { success: true }; }
export async function verifyEmail() { return { success: true }; }
export async function resendVerification() { return { success: true }; }
export async function updateProfile() { return { success: true }; }
export async function changePassword() { return { success: true }; }
export async function deleteAvatar() { return { success: true }; }
