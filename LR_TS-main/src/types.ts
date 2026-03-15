// Источник новости (вложенный объект)
export interface NewsSource {
    id: string | null;
    name: string;
}

// Одна новость
export interface NewsItem {
    author: string | null;
    title: string;
    description: string;
    url: string;
    urlToImage: string | null;
    publishedAt: string;
    source: NewsSource;
}

// Один источник (канал новостей)
export interface Source {
    id: string;
    name: string;
    description: string;
    url: string;
    category: string;
    language: string;
    country: string;
}

// Ответ API — список новостей
export interface NewsResponse {
    status: string;
    totalResults: number;
    articles: NewsItem[];
}

// Ответ API — список источников
export interface SourcesResponse {
    status: string;
    sources: Source[];
}

// Параметры запроса к Loader
export interface RequestOptions {
    sources?: string;
    [key: string]: string | undefined;
}

// Аргумент getResp
export interface GetRespParams {
    endpoint: string;
    options?: RequestOptions;
}
