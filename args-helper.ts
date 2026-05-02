const acceptBooleanValues = ['h']

// TODO: use a library like yargs or commander for more robust argument parsing in the future

const isKey = (arg: string): boolean => {
    return arg.startsWith('-') || arg.startsWith('--');
}

export const parseArgs = (args: string[]): Record<string, string | boolean> => {
    const parsedArgs: Record<string, string | boolean> = {};
    for (let i = 0; i < args.length; i++) {
        const key = args[i];
        const value = args[i + 1];
        if (key) {
            const normalizedKey = key.replace(/^-+/, '');
            if (isKey(key) && value && !value.startsWith('-') && !value.startsWith('--')) {
                parsedArgs[normalizedKey] = value;
                i++; // Skip the value in the next iteration
            } else if (
                (
                    (isKey(key) && !value) || (isKey(key) && value && isKey(value))
                ) 
                && acceptBooleanValues.includes(key.slice(1))
            ) {
                parsedArgs[normalizedKey] = true;
            } else {
                throw new Error(`Invalid argument: ${key} expects a value but got ${value}`);
            }
        } else {
            throw new Error(`Invalid argument: ${key}`);
        }
    }
    return parsedArgs;
}