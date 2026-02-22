export function getEventStatus(start: string, end: string) {
    const now = new Date();
    const startTime = new Date(start);
    const endTime = new Date(end);

    if (now >= startTime && now <= endTime) return "active";
    if (now < startTime) return "upcoming";
    return "ended";
}
