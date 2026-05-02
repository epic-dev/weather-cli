import { getData } from './storage-service.ts';
import { printError } from './log-service.ts';

const getToken = async (): Promise<string | null> => {
    const token = await getData('token');
    if (!token) {
        printError('No token found. Use -t or --token to store a token.');
        return null;
    }
    return token;
}

// I use a generator function to read the stream in chunks, which allows for better memory management and responsiveness when dealing with large responses from APIs.
// In this case it's an overkill, but it's a good practice for real-world applications where the response size can be unpredictable.
async function* readStream(stream: ReadableStream<Uint8Array> | null): AsyncGenerator<string, void, unknown> {
    if (!stream) {
        printError('No data received from the weather API.');
        return;
    }
    const reader = stream.getReader();
    let result = '';
    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            result += new TextDecoder().decode(value);
            yield result;
        }
    } catch (error) {
        printError(`Error reading stream: ${error}`);
    } finally {
        reader.releaseLock();
    }
}

export const getWeatherInfo = async (city?: string) => {
    const token = await getToken();
    if (!token) {
        return;
    }
    const cityName = city;
    if (!cityName) {
        printError('No city specified. Use -c or --city to specify a city.');
        return;
    }
    const url = new URL('https://api.openweathermap.org/data/2.5/weather');
    url.searchParams.append('appid', token);
    url.searchParams.append('q', cityName);
    url.searchParams.append('units', 'metric');

    const response = await fetch(url);
    if (!response.ok) {
        if (response.status === 401) {
            printError('Unauthorized. Please check your token and try again.');
        } else if (response.status === 404) {
            printError(`City "${cityName}" not found. Please check the city name and try again.`);
        } else {
            printError(`Failed to fetch weather information: ${response.statusText}`);
        }
        return;
    }

    const result = readStream(response.body);
    let chunks = '';

    for await (const chunk of result) {
        chunks += chunk;
    }
    
    return chunks;
}