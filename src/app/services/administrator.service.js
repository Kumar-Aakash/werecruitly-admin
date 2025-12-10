import api from '../common/api';
import secureLocalStorage from "react-secure-storage";

const API_URL = "api/v1/administrator/";


const login = (username, password) => {
    return api
        .post(API_URL + "login", {
            username,
            password,
        })
        .then((response) => {
            if (response.data.response_body) {
                secureLocalStorage.setItem("user", JSON.stringify(response.data.response_body));
            }

            return response.data.response_body;
        });
};

const logout = () => {
    secureLocalStorage.removeItem("user");
};

const dashboardSummary = () => {
    return api.get(API_URL + "dashboard-summary");
}

const getUserList = (role, term, page, pageSize) => {
    return api.get(API_URL + "user-list/" + role +"/"+ page + "/" + pageSize + "/" + term);
}

const getUser = (id) => {
    return api.get(API_URL + "user/" + id);
}

const getContactUsMessages = (term, page, pageSize) => {
    return api.get(API_URL + "contact-us/" + page + "/" + pageSize + "/" + term);
}

const changePassword = (oldPassword, newPassword) => {
    return api
        .post(API_URL + "change-password", {
            oldPassword,
            newPassword,
        });
};

const createSupport = (supportData) => {
    return api.post(API_URL + "register", supportData);
}

const getSupportSessions = () => {
    return api.get(API_URL + "support-sessions");
}

const getSupportSessionMessages = (sessionId) => {
    return api.get(API_URL + "support-session-messages/" + sessionId);
}

const validateUsername = (username) => {
    return api.get(API_URL + "validate-username/" + username);
};

const validateEmail = (email) => {
    return api.get(API_URL + "validate-email/" + email);
};

const validatePhone = (phone) => {
    return api.get(API_URL + "validate-phone/" + encodeURIComponent(phone));
};

const AdministratorService = {
    login,
    logout,
    dashboardSummary,
    getUserList,
    getUser,
    getContactUsMessages,
    changePassword,
    createSupport,
    getSupportSessions,
    getSupportSessionMessages,
    validateUsername,
    validateEmail,
    validatePhone
}

export default AdministratorService;
