#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import os from 'os';

/**
 * ApiService - Handles all external API requests
 */
const api = axios.create({ timeout: 10000 });

class ApiService {
    static async getGithubUser(username: string) {
        const { data } = await api.get(`https://api.github.com/users/${username}`);
        return data;
    }

    static async getWeather(city: string) {
        const { data } = await api.get(`https://wttr.in/${city}?format=j1`);
        return data;
    }

    static async getRandomQuote() {
        const { data } = await api.get('https://dummyjson.com/quotes/random');
        return data;
    }

    static async getCurrencyRate(from: string, to: string) {
        const { data } = await api.get(`https://api.exchangerate-api.com/v4/latest/${from.toUpperCase()}`);
        return data.rates[to.toUpperCase()];
    }
}

/**
 * OmCLI - Main CLI Class to register and handle commands
 */
class OmCLI {
    private program: Command;

    constructor() {
        this.program = new Command();
        this.init();
    }

    private init() {
        this.program
            .name('omcli')
            .description('A simple yet powerful custom CLI tool built with Node.js and TypeScript')
            .version('1.0.0');

        this.registerBasicCommands();
        this.registerApiCommands();
        this.registerHelp();
    }

    private registerBasicCommands() {
        this.program.command('greet <name>')
            .description('Greet a user')
            .action((name) => console.log(chalk.blue.bold(`Hello, ${name}! Welcome to OmCLI.`)));

        this.program.command('add <n1> <n2>')
            .description('Add two numbers')
            .action((n1, n2) => console.log(chalk.green(`Result: ${parseFloat(n1) + parseFloat(n2)}`)));

        this.program.command('subtract <n1> <n2>')
            .description('Subtract two numbers')
            .action((n1, n2) => console.log(chalk.green(`Result: ${parseFloat(n1) - parseFloat(n2)}`)));

        this.program.command('multiply <n1> <n2>')
            .description('Multiply two numbers')
            .action((n1, n2) => console.log(chalk.green(`Result: ${parseFloat(n1) * parseFloat(n2)}`)));

        this.program.command('divide <n1> <n2>')
            .description('Divide two numbers')
            .action((n1, n2) => {
                const res = parseFloat(n1) / parseFloat(n2);
                if (!isFinite(res)) return console.log(chalk.red('Error: Division by zero is not allowed.'));
                console.log(chalk.green(`Result: ${res}`));
            });

        this.program.command('fileinfo <file>')
            .description('Get information about a file')
            .action((file) => {
                const fullPath = path.resolve(process.cwd(), file);
                if (!fs.existsSync(fullPath)) return console.log(chalk.red(`Error: File ${file} not found.`));
                const stats = fs.statSync(fullPath);
                console.log(chalk.cyan(`--- ${file} ---`));
                console.log(chalk.yellow(`Size: `) + (stats.size / 1024).toFixed(2) + ' KB');
                console.log(chalk.yellow(`Modified: `) + stats.mtime.toDateString());
            });

        this.program.command('sysinfo')
            .description('Get system specifications')
            .action(() => {
                const cpus = os.cpus();
                console.log(chalk.magenta('--- System Stats ---'));
                console.log(chalk.yellow(`OS: `) + `${os.type()} ${os.release()}`);
                console.log(chalk.yellow(`CPU: `) + (cpus[0]?.model || 'N/A'));
                console.log(chalk.yellow(`RAM: `) + (os.totalmem() / 1e9).toFixed(2) + ' GB');
            });
    }

    private registerApiCommands() {
        this.program.command('github <username>')
            .description('Get GitHub user info')
            .action(async (user) => {
                try {
                    const data = await ApiService.getGithubUser(user);
                    console.log(chalk.cyan('--- GitHub Profile ---'));
                    console.log(`${chalk.yellow('Name:')} ${data.name || 'N/A'}`);
                    console.log(`${chalk.yellow('Repos:')} ${data.public_repos}`);
                } catch { console.log(chalk.red('Error: Could not fetch GitHub info.')); }
            });

        this.program.command('weather <city>')
            .description('Get current weather')
            .action(async (city) => {
                try {
                    const data = await ApiService.getWeather(city);
                    const current = data.current_condition[0];
                    console.log(chalk.cyan(`--- Weather in ${city} ---`));
                    console.log(`${chalk.yellow('Temp:')} ${current.temp_C}°C (${current.weatherDesc[0].value})`);
                } catch { console.log(chalk.red('Error: Could not fetch weather info.')); }
            });

        this.program.command('quote')
            .description('Get a random quote')
            .action(async () => {
                try {
                    const data = await ApiService.getRandomQuote();
                    console.log(chalk.green.italic(`"${data.quote}"`) + chalk.yellow(` - ${data.author}`));
                } catch { console.log(chalk.red('Error: Could not fetch quote.')); }
            });

        this.program.command('currency <amt> <from> <to>')
            .description('Convert currency values')
            .action(async (amt, from, to) => {
                try {
                    const rate = await ApiService.getCurrencyRate(from, to);
                    console.log(chalk.green(`${amt} ${from.toUpperCase()} = ${(parseFloat(amt) * rate).toFixed(2)} ${to.toUpperCase()}`));
                } catch { console.log(chalk.red('Error: Could not convert currency.')); }
            });
    }

    private registerHelp() {
        this.program.on('--help', () => {
            console.log(chalk.cyan('\nExamples:'));
            console.log('  $ omcli greet Ansh');
            console.log('  $ omcli github techcodie');
        });
    }

    public run() {
        this.program.parse(process.argv);
        if (!process.argv.slice(2).length) this.program.outputHelp();
    }
}

// Execution
new OmCLI().run();
