#!/usr/bin/env node
import chalk from 'chalk';
import { getWeatherInfo } from './api.ts';
import { parseArgs } from './args-helper.ts';
import { printError, printHelp, printInfo, printResult, printSuccess } from './log-service.ts';
import { storeData } from './storage-service.ts';

const storeToken = async (token?: string) => {
    if (!token) {
        printError('No token provided. Use -t or --token to specify a token.');
        return;
    }
    await storeData('token', token);
}

const initCLI = async () => {
    console.log(chalk.bgYellowBright('Welcome to the Weather CLI!'));
    const [exec, bin, ...rest] = process.argv;

    let passedArgs;
    try {
        passedArgs = parseArgs(rest);
    } catch (error) {
        printError(`Error parsing arguments: ${error}`);
        printHelp();
        return;
    }

    if (passedArgs.h || passedArgs.help) {
        printHelp();
        return;
    }

    if (passedArgs.t || passedArgs.token) {
        const tokenValue = String(passedArgs.t || passedArgs.token);
        await storeToken(tokenValue);
        printSuccess('Token stored successfully!');
    }

    if (passedArgs.city || passedArgs.c) {
        if (typeof passedArgs.city !== 'boolean' && typeof passedArgs.c !== 'boolean') {
            printInfo(`Fetching weather information for ${passedArgs.city || passedArgs.c}...`);
            const data = await getWeatherInfo(passedArgs.city || passedArgs.c);

            if (!data) { return }

            const weatherData = JSON.parse(data ?? '{}');
            const description = weatherData.weather[0].description;
            const temp = weatherData.main.temp;
            const feelsLike = weatherData.main.feels_like;
            printResult(`\nThe weather in ${passedArgs.city || passedArgs.c} is:`);
            printResult(`\tCurrent weather: ${description}\n\tTemperature: ${temp}°C\n\tFeels like: ${feelsLike}°C`);
            return;
        }
    }
    return printHelp();
}

initCLI();