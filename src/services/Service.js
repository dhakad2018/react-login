import axios from "axios";

var serviceUrl = "http://localhost:3000/";

export const getData = async (parametter) => {
    try {
        return await axios.get(serviceUrl + parametter);
    } catch (error) {
        return error;
    }
}

export const postData = async (parametter, formData) => {
    try {
        const config = {
            method: 'POST',
            url: serviceUrl + parametter,
            headers: { 'Content-Type': 'application/json' },
            data: JSON.stringify(formData)
        }
        return await axios(config);
    } catch (error) {
        return error;
    }
}

export const putData = async (parametter, formData) => {
    try {
        const config = {
            method: 'POST',
            url: serviceUrl + parametter,
            headers: { 'Content-Type': 'application/json' },
            data: JSON.stringify(formData)
        }
        return await axios(config);
    } catch (error) {
        return error;
    }
}

export const deleteData = async (parametter, formData) => {
    try {
        const config = {
            method: 'POST',
            url: serviceUrl + parametter,
            headers: { 'Content-Type': 'application/json' },
            data: JSON.stringify(formData)
        }
        return await axios(config);
    } catch (error) {
        return error;
    }
}

export const getByID = async (parametter, uid) => {
    try {
        return await axios.get(serviceUrl + parametter + uid)
    } catch (error) {
        return error;
    }
}

export const getDatabyuid = async (parametter, uid) => {
    try {
        return await axios.get(serviceUrl + parametter + uid)
    } catch (error) {
        return error;
    }
}
export const traceDatabyuid = async (crtfn, formData) => {
    try {
        const config = {
            method: 'POST',
            url: serviceUrl + crtfn,
            headers: { 'Content-Type': 'application/json' },
            data: JSON.stringify(formData)
        }
        return await axios(config);
    } catch (error) {
        return error;
    }
}

export const postFileData = async (parametter, formData) => {
    try {
        const config = {
            method: 'POST',
            url: serviceUrl + parametter,
            headers: {
                'Content-Type': `multipart/form-data;`
            },
            data: JSON.stringify(formData)
        }
        return await axios(config);
    } catch (error) {
        return error;
    }
}