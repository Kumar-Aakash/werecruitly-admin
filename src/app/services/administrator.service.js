import axios from 'axios';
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

const getApplicants = (term, page, pageSize) => {
    return api.get(API_URL + "applicants/" + page + "/" + pageSize + "/" + term);
}

const getRecruiters = (term, page, pageSize) => {
    return api.get(API_URL + "recruiters/" + page + "/" + pageSize + "/" + term);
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



const AdministratorService = {
    login,
    logout,
    dashboardSummary,
    getApplicants,
    getRecruiters,
    getUser,
    getContactUsMessages,
    changePassword
}

export default AdministratorService;
