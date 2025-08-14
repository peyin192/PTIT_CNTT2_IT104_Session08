enum WeekDays {
  Monday = "Thứ Hai",
  Tuesday = "Thứ Ba",
  Wednesday = "Thứ Tư",
  Thursday = "Thứ Năm",
  Friday = "Thứ Sáu",
  Saturday = "Thứ Bảy",
  Sunday = "Chủ Nhật"
}
let days: string[] = [];
let keys = Object.keys(WeekDays) as Array<keyof typeof WeekDays>;
for (let i = 0; i < keys.length; i++) {
  days[i] = WeekDays[keys[i]];
}
console.log(days[0]); 
console.log(days[1]); 
console.log(days[2]);
console.log(days[3]); 
console.log(days[4]); 
console.log(days[5]); 
console.log(days[6]);

