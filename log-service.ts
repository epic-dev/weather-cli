import chalk from 'chalk';

export const printError = (message: string | TemplateStringsArray): void => {
    console.error(`${chalk.bgRed('Error')}: ${message}`);
}

export const printInfo = (message: string | TemplateStringsArray): void => {
    console.info(`${chalk.bgBlue('Info')}: ${message}`);
}

export const printWarning = (message: string | TemplateStringsArray): void => {
    console.warn(`${chalk.bgYellow('Warning')}: ${message}`);
}

export const printSuccess = (message: string | TemplateStringsArray): void => {
    console.log(`${chalk.bgGreen('Success')}: ${message}`);
}

export const printHelp = (): void => {
    printInfo`Usage: weather [options]
Options:
    -h --help               Show help information
    -c --city <name>        Specify the city to get weather information for
    -t --token              Store a token for authentication (if required by the weather API)
Usage:
    weather -c "New York"    Fetch weather information for New York
`
}

export const printResult = (message: string | TemplateStringsArray): void => {
    console.log(`${message}`);
}