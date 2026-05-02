import fs from 'fs';
import { join } from 'path';
import { homedir } from 'os'
import { printError } from './log-service.ts';

const storageDirPath = join(homedir(), '.weather-cli-data');
const storageFilePath = join(storageDirPath, 'storage.json');

// Ensure the storage directory exists
if (!fs.existsSync(storageDirPath)) {
    fs.mkdirSync(storageDirPath);
}

// Ensure the storage file exists
if (!fs.existsSync(storageFilePath)) {
    fs.writeFileSync(storageFilePath, JSON.stringify({}));
}

export const storeData = async (key: string, value: string): Promise<void> => {
    try {
        const data = await fs.promises.readFile(storageFilePath, 'utf-8');
        const jsonData = JSON.parse(data);
        jsonData[key] = value;
        await fs.promises.writeFile(storageFilePath, JSON.stringify(jsonData, null, 2), { flag: 'w' });
    } catch (error) {
        printError(`Error storing data: ${error}`);
    }
}

export const getData = async (key: string): Promise<string | null> => {
    try {
        const data = await fs.promises.readFile(storageFilePath, 'utf-8');
        const jsonData = JSON.parse(data);
        return jsonData[key] || null;
    } catch (error) {
        printError(`Error fetching data: ${error}`);
        return null;
    }
}

export const deleteData = async (key: string): Promise<void> => {
    try {
        const data = await fs.promises.readFile(storageFilePath, 'utf-8');
        const jsonData = JSON.parse(data);
        delete jsonData[key];
        await fs.promises.writeFile(storageFilePath, JSON.stringify(jsonData, null, 2), { flag: 'w' });
    } catch (error) {
        printError(`Error deleting data: ${error}`);
    }
}