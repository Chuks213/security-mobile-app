// const server_url = "http://192.168.0.127:9001";// DEV
const server_url = "https://security-mobile-app.herokuapp.com"// PROD
const server_port = ""
const api_path = "/api";

// User Routes
export const loginUrl = server_url + server_port + api_path + "/login";
export const forgotPasswordUrl = server_url + server_port + api_path + "/user/forgot-password";
export const userRegistrationUrl = server_url + server_port + api_path + "/user/sign-up";
export const getUserDetailsUrl = server_url + server_port + api_path + "/user/get-current-user-details";
export const validateConfirmationCodeUrl = server_url + server_port + api_path + "/user/validate-confirmation-code";
export const resetPasswordUrl = server_url + server_port + api_path + "/user/password-reset";