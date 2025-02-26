import axios from 'axios';
import api from '../common/api';


const API_URL = "api/v1/general/";

const getCountries = () => {
    return api.get(API_URL + 'countries');
};


const GeneralService = {   
    getCountries
}

export default GeneralService;

