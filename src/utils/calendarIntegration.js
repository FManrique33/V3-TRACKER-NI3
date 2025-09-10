// This file would contain logic for integrating with external calendars.
// For now, it's a placeholder as the request is for "Integrate with external calendars"
// which implies preparing for future integration rather than immediate full implementation.

// Example placeholder function:
export const exportToICal = (tasks) => {
    let icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//TaskMaster Pro//NONSGML v1.0//EN\n`;

    tasks.forEach(task => {
        if (task.scheduledDate) {
            const startDate = new Date(task.scheduledDate);
            // For simplicity, assuming all-day events for now
            const formattedStartDate = format(startDate, 'yyyyMMdd');
            const formattedEndDate = format(startDate, 'yyyyMMdd'); // For all-day, end date is same as start

            icsContent += `BEGIN:VEVENT
UID:${task.id}@taskmasterpro.com
DTSTAMP:${format(new Date(), 'yyyyMMddTHHmmss')}Z
DTSTART;VALUE=DATE:${formattedStartDate}
DTEND;VALUE=DATE:${formattedEndDate}
SUMMARY:${task.description} (${task.building})
DESCRIPTION:Task Type: ${task.taskType}\\nResponsible Engineer: ${task.responsibleEngineer || 'N/A'}\\nStatus: ${task.status}
END:VEVENT\n`;
        }
    });

    icsContent += `END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'tasks.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

// You could also add functions for:
// - Importing from Google Calendar/Outlook (requires OAuth setup)
// - Displaying events from external calendars (requires API calls)
// These are more complex and would involve external libraries or direct API integrations.