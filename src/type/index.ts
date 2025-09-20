export type GuessHistory = {
    guess: string;
    correctPosition: number;
    correctDigit: number;
}

export type Mode = {
    length: number;
    allowDuplicate: boolean;
}