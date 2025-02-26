import axios from 'axios';
import api from '../common/api';


const API_URL = "api/v1/user/";



const me = () => {
    return api.get(API_URL + "me");
};



const UserService = {
    me
}

export default UserService;
