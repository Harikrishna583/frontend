// INSERT INTO tf_leads
// (Cust_ID, Lead_ID, first_name, last_name, password, mobile, email, address, city, state, pincode, reffered_by, programs, age, gender, height, weight, targetweight, active_type, healthreport, diettype, dob, profession, is_active, other_info, created_at, status, coachid, connectedon, toreconnecton, leadtype, conversations, tflead, isreferralurl, coachname, referrer_name, referrer_mobilenumber, referralcode, referralby, iscoachadded)
// VALUES
// (53,53, 'thinkfit', 'thinkfit',
//  '$2b$10$EpINIDZg/Wwvf9d8gEGcjeB0VBay/w3pVmWvm7QqUm8qRglsC/Nve', '9876543210', 'thinkfit@example.com', 
//  '123 Main Street', 'Hyderabad', 'Telangana', '500001', 'Friend',
//  'Weight Loss Program', 25, 'Male',
//  168, 60, 55, 'Moderate', 'No issues', 'Non-Vegetarian', '2000-01-13',
//  'Software Engineer', 1, 'Loves fitness training', NOW(), 'New', 
//  'COACH001', NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY), 'Lead', 'Initial consultation scheduled',
//  1, 0, 'COACH001', 'Ravi Kumar', '9123456789', 'REF12345', 'App Referral', 1);





//  INSERT INTO `tf_userprogram` (
//     `Cust_ID`,
//     `forprogram`,
//     `status`,
//     `diettype`,
//     `programstartday`,
//     `total_program_days`,
//     `number_of_snack`,
//     `dayofprogram`,
//     `weight`,
//     `targetweight`,
//     `cycletargetweight`,
//     `noofcycle`,
//     `sos_history`,
//     `reschedule_history`
// ) VALUES (
//     96,
//     'program_name_here',
//     'RUNNING',
//     'diet_type_here',
//     '2025-09-06',
//     '48',
//     '10',
//     0,
//     70.5,
//     65.0,
//     63.0,
//     1,
//     'sos_history_data',
//     'reschedule_history_data'
// );