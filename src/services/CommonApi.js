const BASE_URL = "http://192.168.104.23:5002/api";

export const DPAPI = async ({
    con,
    action,
    process,
    payload = {}
}) => {
    try {

        const response = await fetch(`${BASE_URL}/dp/process`, {
            method: "POST",
            credentials: "include", // sends HttpOnly cookie automatically
            headers: {
                "Content-Type": "application/json",
                "connectionstring": con,
                "actionname": action,
                "processcode": process
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();
        return result;

    } catch (error) {
        console.error("API Error:", error);
    }
};


export const PMIAPI = async ({
    con,
    action,
    process,
    payload = {}
}) => {
    try {


        const response = await fetch(`${BASE_URL}/pmi/process`, {
            method: "POST",
            credentials: "include", // sends HttpOnly cookie automatically
            headers: {
                "Content-Type": "application/json",
                "connectionstring": con,
                "actionname": action,
                "processcode": process
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();
        return result;

    } catch (error) {
        console.error("API Error:", error);
    }
};


export const INSAPI = async ({
    con,
    action,
    process,
    payload = {}
}) => {
    try {


        const response = await fetch(`${BASE_URL}/insurance/process`, {
            method: "POST",
            credentials: "include", // sends HttpOnly cookie automatically
            headers: {
                "Content-Type": "application/json",
                "connectionstring": con,
                "actionname": action,
                "processcode": process
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();
        return result;

    } catch (error) {
        console.error("API Error:", error);
    }
};


export const COURAPI = async ({
    con,
    action,
    process,
    payload = {}
}) => {
    try {


        const response = await fetch(`${BASE_URL}/courier/process`, {
            method: "POST",
            credentials: "include", // sends HttpOnly cookie automatically
            headers: {
                "Content-Type": "application/json",
                "connectionstring": con,
                "actionname": action,
                "processcode": process
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();
        return result;

    } catch (error) {
        console.error("API Error:", error);
    }
};


export const SMDAPI = async ({
    con,
    action,
    process,
    payload = {}
}) => {
    try {


        const response = await fetch(`${BASE_URL}/smd/process`, {
            method: "POST",
            credentials: "include", // sends HttpOnly cookie automatically
            headers: {
                "Content-Type": "application/json",
                "connectionstring": con,
                "actionname": action,
                "processcode": process
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();
        return result;

    } catch (error) {
        console.error("API Error:", error);
    }
};


export const HRAPI = async ({
    con,
    action,
    process,
    payload = {}
}) => {
    try {


        const response = await fetch(`${BASE_URL}/hr/process`, {
            method: "POST",
            credentials: "include", // sends HttpOnly cookie automatically
            headers: {
                "Content-Type": "application/json",
                "connectionstring": con,
                "actionname": action,
                "processcode": process
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();
        return result;

    } catch (error) {
        console.error("API Error:", error);
    }
};
