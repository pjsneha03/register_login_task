import { combineReducers } from 'redux';
 
const authReducer = (state = null, action) => {
    switch (action.type) {
        case 'SET_STUDENT': return action.payload;
        default: return state;
    }
};
 
export default combineReducers({
    currentStudent: authReducer
});