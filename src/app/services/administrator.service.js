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



const AdministratorService = {
    login,
    logout,
    dashboardSummary
}

export default AdministratorService;
