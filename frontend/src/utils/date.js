// Utility for date formatting using moment.js
import moment from 'moment';

export function formatDate(dateStr) {
  return moment(dateStr).format('MMMM Do YYYY, h:mm:ss a');
}
