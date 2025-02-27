import { configureStore } from '@reduxjs/toolkit';
import messageReducer from './slices/message';
import authReducer from './slices/auth';
import administratorReducer from './slices/administrator';
import loaderReducer from './slices/loader';



const reducer = {
    message: messageReducer,
    auth: authReducer,
    administrator: administratorReducer,
    loader: loaderReducer,
};

export const store = configureStore({
    reducer: reducer,
    devTools: true
});

