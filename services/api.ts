const API_BASE_URL = 'https://api.countrystatecity.in/v1';
const API_KEY = 'fe6444a8ab79d051abbf666a5335c52b13dfd58bf4054efeaa74a613722a6cdf';

const headers = {
    'X-CSCAPI-KEY': API_KEY,
};

export interface Country {
    iso2: string;
    iso3: string;
    name: string;
}

export interface State {
    iso2: string;
    name: string;
}

export interface City {
    name: string;
}

export const getCountries = async (): Promise<Country[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/countries`, {
            headers,
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching countries:', error);
        throw error;
    }
};

export const getStatesByCountry = async (countryIso2: string): Promise<State[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/countries/${countryIso2}/states`, {
            headers,
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching states:', error);
        throw error;
    }
};

export const getCitiesByState = async (countryIso2: string, stateIso2: string): Promise<City[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/countries/${countryIso2}/states/${stateIso2}/cities`, {
            headers,
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching cities:', error);
        throw error;
    }
};
