type AppConfigType = {
    name: string,
    github: {
        title: string,
        url: string
    },
    author: {
        name: string,
        url: string
    },
}

export const appConfig: AppConfigType = {
    name: import.meta.env.VITE_APP_NAME ?? "Ingenious Translate",
    github: {
        title: "Ingenious Translate",
        url: "https://github.com/yokesh-ks/translate",
    },
    author: {
        name: "yokesh-ks",
        url: "https://www.yokesh.in",
    }
}

export const baseUrl = import.meta.env.VITE_BASE_URL ?? ""
