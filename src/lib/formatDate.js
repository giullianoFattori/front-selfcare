const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'medium',
    timeStyle: 'short'
});
export const formatDateTime = (isoDate) => {
    return dateFormatter.format(new Date(isoDate));
};
export const formatDateRelative = (isoDate) => {
    const value = new Date(isoDate);
    const now = new Date();
    const diff = now.getTime() - value.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    if (minutes < 60) {
        return `há ${minutes} minuto${minutes !== 1 ? 's' : ''}`;
    }
    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
        return `há ${hours} hora${hours !== 1 ? 's' : ''}`;
    }
    const days = Math.floor(hours / 24);
    if (days < 7) {
        return `há ${days} dia${days !== 1 ? 's' : ''}`;
    }
    return dateFormatter.format(value);
};
