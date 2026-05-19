import * as vscode from 'vscode';
import * as markdownItContainer from 'markdown-it-container';

export function activate(context: vscode.ExtensionContext) {
    console.log('Markdown Custom Syntax extension activated!');

    const insertAlert = vscode.commands.registerCommand('markdown.insertAlert', () => {
        const editor = vscode.window.activeTextEditor;
        if (editor) {
            editor.edit(editBuilder => {
                editBuilder.insert(editor.selection.active, '\n:::alert\nYour alert text here\n:::\n');
            });
        }
    });
    
    const insertSpoiler = vscode.commands.registerCommand('markdown.insertSpoiler', () => {
        const editor = vscode.window.activeTextEditor;
        if (editor) {
            editor.edit(editBuilder => {
                editBuilder.insert(editor.selection.active, '\n???spoiler "Click to reveal"\nHidden content here\n???\n');
            });
        }
    });
    
    context.subscriptions.push(insertAlert, insertSpoiler);

    return {
        extendMarkdownIt(md: any) {
            // Плагин для alert блоков
            md.use(markdownItContainer, 'alert', {
                validate: (params: string) => {
                    return params.trim().match(/^alert\s*$/);
                },
                render: (tokens: any[], idx: number) => {
                    const token = tokens[idx];
                    
                    if (token.nesting === 1) {
                        // Открывающий тег
                        return '<div class="custom-alert">\n';
                    } else {
                        // Закрывающий тег
                        return '</div>\n';
                    }
                }
            });

            md.use(markdownItContainer, 'spoiler', {
                marker: '?',
                validate: (params: string) => {
                    return params.trim().match(/^spoiler\s+(.+)$/);
                },
                render: (tokens: any[], idx: number) => {
                    const token = tokens[idx];
                    const matches = token.info.trim().match(/^spoiler\s+(.+)$/);
                    
                    if (token.nesting === 1) {
                        // Открывающий тег - получаем заголовок
                        const title = matches ? matches[1] : 'Spoiler';
                        // Убираем кавычки если они есть
                        const cleanTitle = title.replace(/^["']|["']$/g, '');
                        return `<details class="custom-spoiler">\n<summary>${cleanTitle}</summary>\n<div class="spoiler-content">\n`;
                    } else {
                        // Закрывающий тег
                        return `</div>\n</details>\n`;
                    }
                }
            });

            md.use(markdownItContainer, 'spoiler-short', {
                marker: '?',
                validate: (params: string) => {
                    return params.trim() === 'spoiler';
                },
                render: (tokens: any[], idx: number) => {
                    const token = tokens[idx];
                    
                    if (token.nesting === 1) {
                        return '<details class="custom-spoiler">\n<summary>Spoiler</summary>\n<div class="spoiler-content">\n';
                    } else {
                        return '</div>\n</details>\n';
                    }
                }
            });
            
            return md;
        }
    };
}
