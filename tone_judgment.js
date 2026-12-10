/********************** 
 * Tone_Judgment *
 **********************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2026.2.4.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'tone_judgment';  // from the Builder filename that created this script
let expInfo = {
    'participant': '101',
    'session': '001',
    'listNo': '',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([1,1,1]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(introRoutineBegin());
flowScheduler.add(introRoutineEachFrame());
flowScheduler.add(introRoutineEnd());
const pracLoopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(pracLoopLoopBegin(pracLoopLoopScheduler));
flowScheduler.add(pracLoopLoopScheduler);
flowScheduler.add(pracLoopLoopEnd);





flowScheduler.add(exp_introRoutineBegin());
flowScheduler.add(exp_introRoutineEachFrame());
flowScheduler.add(exp_introRoutineEnd());
const expLoop1LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(expLoop1LoopBegin(expLoop1LoopScheduler));
flowScheduler.add(expLoop1LoopScheduler);
flowScheduler.add(expLoop1LoopEnd);





const expLoop2LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(expLoop2LoopBegin(expLoop2LoopScheduler));
flowScheduler.add(expLoop2LoopScheduler);
flowScheduler.add(expLoop2LoopEnd);





const expLoop3LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(expLoop3LoopBegin(expLoop3LoopScheduler));
flowScheduler.add(expLoop3LoopScheduler);
flowScheduler.add(expLoop3LoopEnd);





const expLoop4LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(expLoop4LoopBegin(expLoop4LoopScheduler));
flowScheduler.add(expLoop4LoopScheduler);
flowScheduler.add(expLoop4LoopEnd);





flowScheduler.add(end_screenRoutineBegin());
flowScheduler.add(end_screenRoutineEachFrame());
flowScheduler.add(end_screenRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'resources/practice_trials.csv', 'path': 'resources/practice_trials.csv'},
    {'name': 'resources/audio/TNP/004_TNP_zhi_T4T2_FS.wav', 'path': 'resources/audio/TNP/004_TNP_zhi_T4T2_FS.wav'},
    {'name': 'resources/audio/TNP/013_TNP_hu_T2T3_IQ.wav', 'path': 'resources/audio/TNP/013_TNP_hu_T2T3_IQ.wav'},
    {'name': 'resources/audio/TNP/001_TNP_zhi_T1T1_WS.wav', 'path': 'resources/audio/TNP/001_TNP_zhi_T1T1_WS.wav'},
    {'name': 'resources/audio/TNP/015_TNP_hu_T1T4_WQ.wav', 'path': 'resources/audio/TNP/015_TNP_hu_T1T4_WQ.wav'},
    {'name': 'resources/audio/TNP/012_TNP_hu_T3T2_MQ.wav', 'path': 'resources/audio/TNP/012_TNP_hu_T3T2_MQ.wav'},
    {'name': 'resources/audio/TNP/007_TNP_zhi_T2T4_IS.wav', 'path': 'resources/audio/TNP/007_TNP_zhi_T2T4_IS.wav'},
    {'name': 'resources/audio/TNP/010_TNP_hu_T4T1_FQ.wav', 'path': 'resources/audio/TNP/010_TNP_hu_T4T1_FQ.wav'},
    {'name': 'resources/audio/TNP/006_TNP_zhi_T3T3_MS.wav', 'path': 'resources/audio/TNP/006_TNP_zhi_T3T3_MS.wav'},
    {'name': 'resources/list1.csv', 'path': 'resources/list1.csv'},
    {'name': 'resources/audio/TN/280_TN_C_T1T3_FQ.wav', 'path': 'resources/audio/TN/280_TN_C_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/204_TN_B_T3T2_FS.wav', 'path': 'resources/audio/TN/204_TN_B_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/031_TN_A_T1T4_MQ.wav', 'path': 'resources/audio/TN/031_TN_A_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/341_TN_C_T3T3_WQ.wav', 'path': 'resources/audio/TN/341_TN_C_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/132_TN_B_T1T1_FS.wav', 'path': 'resources/audio/TN/132_TN_B_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/090_TN_A_T3T4_IS.wav', 'path': 'resources/audio/TN/090_TN_A_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/162_TN_B_T2T1_IS.wav', 'path': 'resources/audio/TN/162_TN_B_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/335_TN_C_T3T2_MQ.wav', 'path': 'resources/audio/TN/335_TN_C_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/411_TN_D_T1T4_MS.wav', 'path': 'resources/audio/TN/411_TN_D_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/231_TN_B_T4T1_MQ.wav', 'path': 'resources/audio/TN/231_TN_B_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/292_TN_C_T2T1_FS.wav', 'path': 'resources/audio/TN/292_TN_C_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/150_TN_B_T1T3_IQ.wav', 'path': 'resources/audio/TN/150_TN_B_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/501_TN_D_T4T3_WQ.wav', 'path': 'resources/audio/TN/501_TN_D_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/159_TN_B_T1T4_MQ.wav', 'path': 'resources/audio/TN/159_TN_B_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/468_TN_D_T3T3_FS.wav', 'path': 'resources/audio/TN/468_TN_D_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/171_TN_B_T2T2_MS.wav', 'path': 'resources/audio/TN/171_TN_B_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/257_TN_C_T1T1_WS.wav', 'path': 'resources/audio/TN/257_TN_C_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/200_TN_B_T3T1_FQ.wav', 'path': 'resources/audio/TN/200_TN_B_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/045_TN_A_T2T2_WQ.wav', 'path': 'resources/audio/TN/045_TN_A_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/362_TN_C_T4T2_IS.wav', 'path': 'resources/audio/TN/362_TN_C_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/448_TN_D_T2T4_FQ.wav', 'path': 'resources/audio/TN/448_TN_D_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/326_TN_C_T3T1_IQ.wav', 'path': 'resources/audio/TN/326_TN_C_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/099_TN_A_T4T1_MS.wav', 'path': 'resources/audio/TN/099_TN_A_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/431_TN_D_T2T2_MQ.wav', 'path': 'resources/audio/TN/431_TN_D_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/020_TN_A_T1T3_FS.wav', 'path': 'resources/audio/TN/020_TN_A_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/302_TN_C_T2T2_IQ.wav', 'path': 'resources/audio/TN/302_TN_C_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/071_TN_A_T3T1_MQ.wav', 'path': 'resources/audio/TN/071_TN_A_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/492_TN_D_T4T2_FS.wav', 'path': 'resources/audio/TN/492_TN_D_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/141_TN_B_T1T2_WQ.wav', 'path': 'resources/audio/TN/141_TN_B_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/454_TN_D_T3T1_IQ.wav', 'path': 'resources/audio/TN/454_TN_D_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/054_TN_A_T2T3_IQ.wav', 'path': 'resources/audio/TN/054_TN_A_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/211_TN_B_T3T3_MS.wav', 'path': 'resources/audio/TN/211_TN_B_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/060_TN_A_T2T4_FS.wav', 'path': 'resources/audio/TN/060_TN_A_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/477_TN_D_T3T4_WQ.wav', 'path': 'resources/audio/TN/477_TN_D_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/005_TN_A_T1T1_WQ.wav', 'path': 'resources/audio/TN/005_TN_A_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/254_TN_B_T4T4_IQ.wav', 'path': 'resources/audio/TN/254_TN_B_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/386_TN_D_T1T1_IS.wav', 'path': 'resources/audio/TN/386_TN_D_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/112_TN_A_T4T2_FQ.wav', 'path': 'resources/audio/TN/112_TN_A_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/401_TN_D_T1T3_WS.wav', 'path': 'resources/audio/TN/401_TN_D_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/121_TN_A_T4T4_WS.wav', 'path': 'resources/audio/TN/121_TN_A_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/288_TN_C_T1T4_FQ.wav', 'path': 'resources/audio/TN/288_TN_C_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/233_TN_B_T4T2_WS.wav', 'path': 'resources/audio/TN/233_TN_B_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/073_TN_A_T3T2_WS.wav', 'path': 'resources/audio/TN/073_TN_A_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/189_TN_B_T2T4_WQ.wav', 'path': 'resources/audio/TN/189_TN_B_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/380_TN_C_T4T4_FS.wav', 'path': 'resources/audio/TN/380_TN_C_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/417_TN_D_T2T1_WS.wav', 'path': 'resources/audio/TN/417_TN_D_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/357_TN_C_T4T1_WQ.wav', 'path': 'resources/audio/TN/357_TN_C_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/178_TN_B_T2T3_IS.wav', 'path': 'resources/audio/TN/178_TN_B_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/483_TN_D_T4T1_MS.wav', 'path': 'resources/audio/TN/483_TN_D_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/040_TN_A_T2T1_FQ.wav', 'path': 'resources/audio/TN/040_TN_A_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/464_TN_D_T3T2_FQ.wav', 'path': 'resources/audio/TN/464_TN_D_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/114_TN_A_T4T3_IS.wav', 'path': 'resources/audio/TN/114_TN_A_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/305_TN_C_T2T3_WS.wav', 'path': 'resources/audio/TN/305_TN_C_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/510_TN_D_T4T4_IQ.wav', 'path': 'resources/audio/TN/510_TN_D_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/217_TN_B_T3T4_WS.wav', 'path': 'resources/audio/TN/217_TN_B_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/014_TN_A_T1T2_IQ.wav', 'path': 'resources/audio/TN/014_TN_A_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/346_TN_C_T3T4_IS.wav', 'path': 'resources/audio/TN/346_TN_C_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/394_TN_D_T1T2_IS.wav', 'path': 'resources/audio/TN/394_TN_D_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/375_TN_C_T4T3_MQ.wav', 'path': 'resources/audio/TN/375_TN_C_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/439_TN_D_T2T3_MQ.wav', 'path': 'resources/audio/TN/439_TN_D_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/267_TN_C_T1T2_MS.wav', 'path': 'resources/audio/TN/267_TN_C_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/248_TN_B_T4T3_FQ.wav', 'path': 'resources/audio/TN/248_TN_B_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/083_TN_A_T3T3_MS.wav', 'path': 'resources/audio/TN/083_TN_A_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/315_TN_C_T2T4_MS.wav', 'path': 'resources/audio/TN/315_TN_C_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/410_TN_D_T1T4_IS.wav', 'path': 'resources/audio/TN/410_TN_D_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/170_TN_B_T2T2_IS.wav', 'path': 'resources/audio/TN/170_TN_B_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/500_TN_D_T4T3_FS.wav', 'path': 'resources/audio/TN/500_TN_D_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/022_TN_A_T1T3_IQ.wav', 'path': 'resources/audio/TN/022_TN_A_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/421_TN_D_T2T1_WQ.wav', 'path': 'resources/audio/TN/421_TN_D_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/351_TN_C_T3T4_MQ.wav', 'path': 'resources/audio/TN/351_TN_C_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/443_TN_D_T2T4_MS.wav', 'path': 'resources/audio/TN/443_TN_D_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/321_TN_C_T3T1_WS.wav', 'path': 'resources/audio/TN/321_TN_C_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/032_TN_A_T1T4_FQ.wav', 'path': 'resources/audio/TN/032_TN_A_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/432_TN_D_T2T2_FQ.wav', 'path': 'resources/audio/TN/432_TN_D_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/283_TN_C_T1T4_MS.wav', 'path': 'resources/audio/TN/283_TN_C_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/449_TN_D_T3T1_WS.wav', 'path': 'resources/audio/TN/449_TN_D_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/160_TN_B_T1T4_FQ.wav', 'path': 'resources/audio/TN/160_TN_B_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/482_TN_D_T4T1_IS.wav', 'path': 'resources/audio/TN/482_TN_D_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/082_TN_A_T3T3_IS.wav', 'path': 'resources/audio/TN/082_TN_A_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/297_TN_C_T2T2_WS.wav', 'path': 'resources/audio/TN/297_TN_C_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/125_TN_A_T4T4_WQ.wav', 'path': 'resources/audio/TN/125_TN_A_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/294_TN_C_T2T1_IQ.wav', 'path': 'resources/audio/TN/294_TN_C_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/470_TN_D_T3T3_IQ.wav', 'path': 'resources/audio/TN/470_TN_D_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/009_TN_A_T1T2_WS.wav', 'path': 'resources/audio/TN/009_TN_A_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/356_TN_C_T4T1_FS.wav', 'path': 'resources/audio/TN/356_TN_C_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/391_TN_D_T1T1_MQ.wav', 'path': 'resources/audio/TN/391_TN_D_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/237_TN_B_T4T2_WQ.wav', 'path': 'resources/audio/TN/237_TN_B_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/004_TN_A_T1T1_FS.wav', 'path': 'resources/audio/TN/004_TN_A_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/167_TN_B_T2T1_MQ.wav', 'path': 'resources/audio/TN/167_TN_B_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/275_TN_C_T1T3_MS.wav', 'path': 'resources/audio/TN/275_TN_C_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/072_TN_A_T3T1_FQ.wav', 'path': 'resources/audio/TN/072_TN_A_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/145_TN_B_T1T3_WS.wav', 'path': 'resources/audio/TN/145_TN_B_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/095_TN_A_T3T4_MQ.wav', 'path': 'resources/audio/TN/095_TN_A_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/440_TN_D_T2T3_FQ.wav', 'path': 'resources/audio/TN/440_TN_D_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/336_TN_C_T3T2_FQ.wav', 'path': 'resources/audio/TN/336_TN_C_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/243_TN_B_T4T3_MS.wav', 'path': 'resources/audio/TN/243_TN_B_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/261_TN_C_T1T1_WQ.wav', 'path': 'resources/audio/TN/261_TN_C_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/044_TN_A_T2T2_FS.wav', 'path': 'resources/audio/TN/044_TN_A_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/266_TN_C_T1T2_IS.wav', 'path': 'resources/audio/TN/266_TN_C_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/183_TN_B_T2T3_MQ.wav', 'path': 'resources/audio/TN/183_TN_B_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/367_TN_C_T4T2_MQ.wav', 'path': 'resources/audio/TN/367_TN_C_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/210_TN_B_T3T3_IS.wav', 'path': 'resources/audio/TN/210_TN_B_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/098_TN_A_T4T1_IS.wav', 'path': 'resources/audio/TN/098_TN_A_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/221_TN_B_T3T4_WQ.wav', 'path': 'resources/audio/TN/221_TN_B_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/119_TN_A_T4T3_MQ.wav', 'path': 'resources/audio/TN/119_TN_A_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/476_TN_D_T3T4_FS.wav', 'path': 'resources/audio/TN/476_TN_D_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/134_TN_B_T1T1_IQ.wav', 'path': 'resources/audio/TN/134_TN_B_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/459_TN_D_T3T2_MS.wav', 'path': 'resources/audio/TN/459_TN_D_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/249_TN_B_T4T4_WS.wav', 'path': 'resources/audio/TN/249_TN_B_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/314_TN_C_T2T4_IS.wav', 'path': 'resources/audio/TN/314_TN_C_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/206_TN_B_T3T2_IQ.wav', 'path': 'resources/audio/TN/206_TN_B_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/405_TN_D_T1T3_WQ.wav', 'path': 'resources/audio/TN/405_TN_D_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/107_TN_A_T4T2_MS.wav', 'path': 'resources/audio/TN/107_TN_A_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/140_TN_B_T1T2_FS.wav', 'path': 'resources/audio/TN/140_TN_B_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/309_TN_C_T2T3_WQ.wav', 'path': 'resources/audio/TN/309_TN_C_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/494_TN_D_T4T2_IQ.wav', 'path': 'resources/audio/TN/494_TN_D_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/035_TN_A_T2T1_MS.wav', 'path': 'resources/audio/TN/035_TN_A_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/340_TN_C_T3T3_FS.wav', 'path': 'resources/audio/TN/340_TN_C_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/505_TN_D_T4T4_WS.wav', 'path': 'resources/audio/TN/505_TN_D_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/062_TN_A_T2T4_IQ.wav', 'path': 'resources/audio/TN/062_TN_A_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/232_TN_B_T4T1_FQ.wav', 'path': 'resources/audio/TN/232_TN_B_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/399_TN_D_T1T2_MQ.wav', 'path': 'resources/audio/TN/399_TN_D_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/188_TN_B_T2T4_FS.wav', 'path': 'resources/audio/TN/188_TN_B_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/382_TN_C_T4T4_IQ.wav', 'path': 'resources/audio/TN/382_TN_C_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/195_TN_B_T3T1_MS.wav', 'path': 'resources/audio/TN/195_TN_B_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/049_TN_A_T2T3_WS.wav', 'path': 'resources/audio/TN/049_TN_A_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/376_TN_C_T4T3_FQ.wav', 'path': 'resources/audio/TN/376_TN_C_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/077_TN_A_T3T2_WQ.wav', 'path': 'resources/audio/TN/077_TN_A_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/354_TN_C_T4T1_IS.wav', 'path': 'resources/audio/TN/354_TN_C_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/437_TN_D_T2T3_WQ.wav', 'path': 'resources/audio/TN/437_TN_D_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/075_TN_A_T3T2_MS.wav', 'path': 'resources/audio/TN/075_TN_A_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/498_TN_D_T4T3_IS.wav', 'path': 'resources/audio/TN/498_TN_D_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/284_TN_C_T1T4_FS.wav', 'path': 'resources/audio/TN/284_TN_C_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/086_TN_A_T3T3_IQ.wav', 'path': 'resources/audio/TN/086_TN_A_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/259_TN_C_T1T1_MS.wav', 'path': 'resources/audio/TN/259_TN_C_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/113_TN_A_T4T3_WS.wav', 'path': 'resources/audio/TN/113_TN_A_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/304_TN_C_T2T2_FQ.wav', 'path': 'resources/audio/TN/304_TN_C_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/486_TN_D_T4T1_IQ.wav', 'path': 'resources/audio/TN/486_TN_D_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/069_TN_A_T3T1_WQ.wav', 'path': 'resources/audio/TN/069_TN_A_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/177_TN_B_T2T3_WS.wav', 'path': 'resources/audio/TN/177_TN_B_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/328_TN_C_T3T1_FQ.wav', 'path': 'resources/audio/TN/328_TN_C_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/023_TN_A_T1T3_MQ.wav', 'path': 'resources/audio/TN/023_TN_A_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/295_TN_C_T2T1_MQ.wav', 'path': 'resources/audio/TN/295_TN_C_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/393_TN_D_T1T2_WS.wav', 'path': 'resources/audio/TN/393_TN_D_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/244_TN_B_T4T3_FS.wav', 'path': 'resources/audio/TN/244_TN_B_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/333_TN_C_T3T2_WQ.wav', 'path': 'resources/audio/TN/333_TN_C_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/229_TN_B_T4T1_WQ.wav', 'path': 'resources/audio/TN/229_TN_B_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/307_TN_C_T2T3_MS.wav', 'path': 'resources/audio/TN/307_TN_C_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/089_TN_A_T3T4_WS.wav', 'path': 'resources/audio/TN/089_TN_A_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/429_TN_D_T2T2_WQ.wav', 'path': 'resources/audio/TN/429_TN_D_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/270_TN_C_T1T2_IQ.wav', 'path': 'resources/audio/TN/270_TN_C_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/186_TN_B_T2T4_IS.wav', 'path': 'resources/audio/TN/186_TN_B_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/373_TN_C_T4T3_WQ.wav', 'path': 'resources/audio/TN/373_TN_C_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/002_TN_A_T1T1_IS.wav', 'path': 'resources/audio/TN/002_TN_A_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/456_TN_D_T3T1_FQ.wav', 'path': 'resources/audio/TN/456_TN_D_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/056_TN_A_T2T3_FQ.wav', 'path': 'resources/audio/TN/056_TN_A_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/157_TN_B_T1T4_WQ.wav', 'path': 'resources/audio/TN/157_TN_B_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/361_TN_C_T4T2_WS.wav', 'path': 'resources/audio/TN/361_TN_C_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/135_TN_B_T1T1_MQ.wav', 'path': 'resources/audio/TN/135_TN_B_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/444_TN_D_T2T4_FS.wav', 'path': 'resources/audio/TN/444_TN_D_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/383_TN_C_T4T4_MQ.wav', 'path': 'resources/audio/TN/383_TN_C_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/460_TN_D_T3T2_FS.wav', 'path': 'resources/audio/TN/460_TN_D_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/016_TN_A_T1T2_FQ.wav', 'path': 'resources/audio/TN/016_TN_A_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/219_TN_B_T3T4_MS.wav', 'path': 'resources/audio/TN/219_TN_B_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/318_TN_C_T2T4_IQ.wav', 'path': 'resources/audio/TN/318_TN_C_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/196_TN_B_T3T1_FS.wav', 'path': 'resources/audio/TN/196_TN_B_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/276_TN_C_T1T3_FS.wav', 'path': 'resources/audio/TN/276_TN_C_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/419_TN_D_T2T1_MS.wav', 'path': 'resources/audio/TN/419_TN_D_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/256_TN_B_T4T4_FQ.wav', 'path': 'resources/audio/TN/256_TN_B_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/414_TN_D_T1T4_IQ.wav', 'path': 'resources/audio/TN/414_TN_D_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/042_TN_A_T2T2_IS.wav', 'path': 'resources/audio/TN/042_TN_A_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/512_TN_D_T4T4_FQ.wav', 'path': 'resources/audio/TN/512_TN_D_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/174_TN_B_T2T2_IQ.wav', 'path': 'resources/audio/TN/174_TN_B_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/338_TN_C_T3T3_IS.wav', 'path': 'resources/audio/TN/338_TN_C_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/152_TN_B_T1T3_FQ.wav', 'path': 'resources/audio/TN/152_TN_B_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/474_TN_D_T3T4_IS.wav', 'path': 'resources/audio/TN/474_TN_D_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/108_TN_A_T4T2_FS.wav', 'path': 'resources/audio/TN/108_TN_A_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/471_TN_D_T3T3_MQ.wav', 'path': 'resources/audio/TN/471_TN_D_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/235_TN_B_T4T2_MS.wav', 'path': 'resources/audio/TN/235_TN_B_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/036_TN_A_T2T1_FS.wav', 'path': 'resources/audio/TN/036_TN_A_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/385_TN_D_T1T1_WS.wav', 'path': 'resources/audio/TN/385_TN_D_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/207_TN_B_T3T2_MQ.wav', 'path': 'resources/audio/TN/207_TN_B_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/123_TN_A_T4T4_MS.wav', 'path': 'resources/audio/TN/123_TN_A_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/214_TN_B_T3T3_IQ.wav', 'path': 'resources/audio/TN/214_TN_B_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/029_TN_A_T1T4_WQ.wav', 'path': 'resources/audio/TN/029_TN_A_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/161_TN_B_T2T1_WS.wav', 'path': 'resources/audio/TN/161_TN_B_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/495_TN_D_T4T2_MQ.wav', 'path': 'resources/audio/TN/495_TN_D_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/138_TN_B_T1T2_IS.wav', 'path': 'resources/audio/TN/138_TN_B_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/063_TN_A_T2T4_MQ.wav', 'path': 'resources/audio/TN/063_TN_A_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/403_TN_D_T1T3_MS.wav', 'path': 'resources/audio/TN/403_TN_D_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/102_TN_A_T4T1_IQ.wav', 'path': 'resources/audio/TN/102_TN_A_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/345_TN_C_T3T4_WS.wav', 'path': 'resources/audio/TN/345_TN_C_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/313_TN_C_T2T4_WS.wav', 'path': 'resources/audio/TN/313_TN_C_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/389_TN_D_T1T1_WQ.wav', 'path': 'resources/audio/TN/389_TN_D_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/251_TN_B_T4T4_MS.wav', 'path': 'resources/audio/TN/251_TN_B_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/323_TN_C_T3T1_MS.wav', 'path': 'resources/audio/TN/323_TN_C_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/117_TN_A_T4T3_WQ.wav', 'path': 'resources/audio/TN/117_TN_A_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/156_TN_B_T1T4_FS.wav', 'path': 'resources/audio/TN/156_TN_B_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/481_TN_D_T4T1_WS.wav', 'path': 'resources/audio/TN/481_TN_D_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/218_TN_B_T3T4_IS.wav', 'path': 'resources/audio/TN/218_TN_B_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/296_TN_C_T2T1_FQ.wav', 'path': 'resources/audio/TN/296_TN_C_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/246_TN_B_T4T3_IQ.wav', 'path': 'resources/audio/TN/246_TN_B_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/343_TN_C_T3T3_MQ.wav', 'path': 'resources/audio/TN/343_TN_C_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/409_TN_D_T1T4_WS.wav', 'path': 'resources/audio/TN/409_TN_D_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/332_TN_C_T3T2_FS.wav', 'path': 'resources/audio/TN/332_TN_C_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/165_TN_B_T2T1_WQ.wav', 'path': 'resources/audio/TN/165_TN_B_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/097_TN_A_T4T1_WS.wav', 'path': 'resources/audio/TN/097_TN_A_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/143_TN_B_T1T2_MQ.wav', 'path': 'resources/audio/TN/143_TN_B_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/110_TN_A_T4T2_IQ.wav', 'path': 'resources/audio/TN/110_TN_A_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/286_TN_C_T1T4_IQ.wav', 'path': 'resources/audio/TN/286_TN_C_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/169_TN_B_T2T2_WS.wav', 'path': 'resources/audio/TN/169_TN_B_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/074_TN_A_T3T2_IS.wav', 'path': 'resources/audio/TN/074_TN_A_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/507_TN_D_T4T4_MS.wav', 'path': 'resources/audio/TN/507_TN_D_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/007_TN_A_T1T1_MQ.wav', 'path': 'resources/audio/TN/007_TN_A_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/181_TN_B_T2T3_WQ.wav', 'path': 'resources/audio/TN/181_TN_B_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/359_TN_C_T4T1_MQ.wav', 'path': 'resources/audio/TN/359_TN_C_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/402_TN_D_T1T3_IS.wav', 'path': 'resources/audio/TN/402_TN_D_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/068_TN_A_T3T1_FS.wav', 'path': 'resources/audio/TN/068_TN_A_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/428_TN_D_T2T2_FS.wav', 'path': 'resources/audio/TN/428_TN_D_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/198_TN_B_T3T1_IQ.wav', 'path': 'resources/audio/TN/198_TN_B_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/384_TN_C_T4T4_FQ.wav', 'path': 'resources/audio/TN/384_TN_C_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/451_TN_D_T3T1_MS.wav', 'path': 'resources/audio/TN/451_TN_D_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/024_TN_A_T1T3_FQ.wav', 'path': 'resources/audio/TN/024_TN_A_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/365_TN_C_T4T2_WQ.wav', 'path': 'resources/audio/TN/365_TN_C_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/479_TN_D_T3T4_MQ.wav', 'path': 'resources/audio/TN/479_TN_D_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/028_TN_A_T1T4_FS.wav', 'path': 'resources/audio/TN/028_TN_A_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/208_TN_B_T3T2_FQ.wav', 'path': 'resources/audio/TN/208_TN_B_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/436_TN_D_T2T3_FS.wav', 'path': 'resources/audio/TN/436_TN_D_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/278_TN_C_T1T3_IQ.wav', 'path': 'resources/audio/TN/278_TN_C_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/191_TN_B_T2T4_MQ.wav', 'path': 'resources/audio/TN/191_TN_B_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/265_TN_C_T1T2_WS.wav', 'path': 'resources/audio/TN/265_TN_C_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/503_TN_D_T4T3_MQ.wav', 'path': 'resources/audio/TN/503_TN_D_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/038_TN_A_T2T1_IQ.wav', 'path': 'resources/audio/TN/038_TN_A_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/372_TN_C_T4T3_FS.wav', 'path': 'resources/audio/TN/372_TN_C_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/462_TN_D_T3T2_IQ.wav', 'path': 'resources/audio/TN/462_TN_D_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/064_TN_A_T2T4_FQ.wav', 'path': 'resources/audio/TN/064_TN_A_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/397_TN_D_T1T2_WQ.wav', 'path': 'resources/audio/TN/397_TN_D_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/306_TN_C_T2T3_IS.wav', 'path': 'resources/audio/TN/306_TN_C_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/011_TN_A_T1T2_MS.wav', 'path': 'resources/audio/TN/011_TN_A_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/418_TN_D_T2T1_IS.wav', 'path': 'resources/audio/TN/418_TN_D_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/349_TN_C_T3T4_WQ.wav', 'path': 'resources/audio/TN/349_TN_C_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/496_TN_D_T4T2_FQ.wav', 'path': 'resources/audio/TN/496_TN_D_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/209_TN_B_T3T3_WS.wav', 'path': 'resources/audio/TN/209_TN_B_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/299_TN_C_T2T2_MS.wav', 'path': 'resources/audio/TN/299_TN_C_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/122_TN_A_T4T4_IS.wav', 'path': 'resources/audio/TN/122_TN_A_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/472_TN_D_T3T3_FQ.wav', 'path': 'resources/audio/TN/472_TN_D_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/047_TN_A_T2T2_MQ.wav', 'path': 'resources/audio/TN/047_TN_A_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/228_TN_B_T4T1_FS.wav', 'path': 'resources/audio/TN/228_TN_B_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/051_TN_A_T2T3_MS.wav', 'path': 'resources/audio/TN/051_TN_A_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/147_TN_B_T1T3_MS.wav', 'path': 'resources/audio/TN/147_TN_B_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/093_TN_A_T3T4_WQ.wav', 'path': 'resources/audio/TN/093_TN_A_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/136_TN_B_T1T1_FQ.wav', 'path': 'resources/audio/TN/136_TN_B_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/446_TN_D_T2T4_IQ.wav', 'path': 'resources/audio/TN/446_TN_D_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/081_TN_A_T3T3_WS.wav', 'path': 'resources/audio/TN/081_TN_A_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/234_TN_B_T4T2_IS.wav', 'path': 'resources/audio/TN/234_TN_B_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/258_TN_C_T1T1_IS.wav', 'path': 'resources/audio/TN/258_TN_C_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/426_TN_D_T2T2_IS.wav', 'path': 'resources/audio/TN/426_TN_D_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/088_TN_A_T3T3_FQ.wav', 'path': 'resources/audio/TN/088_TN_A_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/137_TN_B_T1T2_WS.wav', 'path': 'resources/audio/TN/137_TN_B_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/370_TN_C_T4T3_IS.wav', 'path': 'resources/audio/TN/370_TN_C_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/039_TN_A_T2T1_MQ.wav', 'path': 'resources/audio/TN/039_TN_A_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/337_TN_C_T3T3_WS.wav', 'path': 'resources/audio/TN/337_TN_C_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/422_TN_D_T2T1_IQ.wav', 'path': 'resources/audio/TN/422_TN_D_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/115_TN_A_T4T3_MS.wav', 'path': 'resources/audio/TN/115_TN_A_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/272_TN_C_T1T2_FQ.wav', 'path': 'resources/audio/TN/272_TN_C_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/508_TN_D_T4T4_FS.wav', 'path': 'resources/audio/TN/508_TN_D_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/026_TN_A_T1T4_IS.wav', 'path': 'resources/audio/TN/026_TN_A_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/469_TN_D_T3T3_WQ.wav', 'path': 'resources/audio/TN/469_TN_D_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/052_TN_A_T2T3_FS.wav', 'path': 'resources/audio/TN/052_TN_A_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/353_TN_C_T4T1_WS.wav', 'path': 'resources/audio/TN/353_TN_C_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/205_TN_B_T3T2_WQ.wav', 'path': 'resources/audio/TN/205_TN_B_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/012_TN_A_T1T2_FS.wav', 'path': 'resources/audio/TN/012_TN_A_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/381_TN_C_T4T4_WQ.wav', 'path': 'resources/audio/TN/381_TN_C_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/452_TN_D_T3T1_FS.wav', 'path': 'resources/audio/TN/452_TN_D_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/001_TN_A_T1T1_WS.wav', 'path': 'resources/audio/TN/001_TN_A_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/216_TN_B_T3T3_FQ.wav', 'path': 'resources/audio/TN/216_TN_B_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/262_TN_C_T1T1_IQ.wav', 'path': 'resources/audio/TN/262_TN_C_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/488_TN_D_T4T1_FQ.wav', 'path': 'resources/audio/TN/488_TN_D_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/300_TN_C_T2T2_FS.wav', 'path': 'resources/audio/TN/300_TN_C_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/247_TN_B_T4T3_MQ.wav', 'path': 'resources/audio/TN/247_TN_B_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/021_TN_A_T1T3_WQ.wav', 'path': 'resources/audio/TN/021_TN_A_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/226_TN_B_T4T1_IS.wav', 'path': 'resources/audio/TN/226_TN_B_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/287_TN_C_T1T4_MQ.wav', 'path': 'resources/audio/TN/287_TN_C_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/066_TN_A_T3T1_IS.wav', 'path': 'resources/audio/TN/066_TN_A_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/185_TN_B_T2T4_WS.wav', 'path': 'resources/audio/TN/185_TN_B_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/473_TN_D_T3T4_WS.wav', 'path': 'resources/audio/TN/473_TN_D_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/104_TN_A_T4T1_FQ.wav', 'path': 'resources/audio/TN/104_TN_A_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/447_TN_D_T2T4_MQ.wav', 'path': 'resources/audio/TN/447_TN_D_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/252_TN_B_T4T4_FS.wav', 'path': 'resources/audio/TN/252_TN_B_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/078_TN_A_T3T2_IQ.wav', 'path': 'resources/audio/TN/078_TN_A_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/434_TN_D_T2T3_IS.wav', 'path': 'resources/audio/TN/434_TN_D_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/238_TN_B_T4T2_IQ.wav', 'path': 'resources/audio/TN/238_TN_B_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/041_TN_A_T2T2_WS.wav', 'path': 'resources/audio/TN/041_TN_A_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/497_TN_D_T4T3_WS.wav', 'path': 'resources/audio/TN/497_TN_D_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/176_TN_B_T2T2_FQ.wav', 'path': 'resources/audio/TN/176_TN_B_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/347_TN_C_T3T4_MS.wav', 'path': 'resources/audio/TN/347_TN_C_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/148_TN_B_T1T3_FS.wav', 'path': 'resources/audio/TN/148_TN_B_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/061_TN_A_T2T4_WQ.wav', 'path': 'resources/audio/TN/061_TN_A_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/279_TN_C_T1T3_MQ.wav', 'path': 'resources/audio/TN/279_TN_C_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/091_TN_A_T3T4_MS.wav', 'path': 'resources/audio/TN/091_TN_A_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/363_TN_C_T4T2_MS.wav', 'path': 'resources/audio/TN/363_TN_C_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/154_TN_B_T1T4_IS.wav', 'path': 'resources/audio/TN/154_TN_B_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/293_TN_C_T2T1_WQ.wav', 'path': 'resources/audio/TN/293_TN_C_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/416_TN_D_T1T4_FQ.wav', 'path': 'resources/audio/TN/416_TN_D_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/126_TN_A_T4T4_IQ.wav', 'path': 'resources/audio/TN/126_TN_A_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/330_TN_C_T3T2_IS.wav', 'path': 'resources/audio/TN/330_TN_C_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/163_TN_B_T2T1_MS.wav', 'path': 'resources/audio/TN/163_TN_B_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/387_TN_D_T1T1_MS.wav', 'path': 'resources/audio/TN/387_TN_D_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/310_TN_C_T2T3_IQ.wav', 'path': 'resources/audio/TN/310_TN_C_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/199_TN_B_T3T1_MQ.wav', 'path': 'resources/audio/TN/199_TN_B_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/320_TN_C_T2T4_FQ.wav', 'path': 'resources/audio/TN/320_TN_C_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/395_TN_D_T1T2_MS.wav', 'path': 'resources/audio/TN/395_TN_D_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/222_TN_B_T3T4_IQ.wav', 'path': 'resources/audio/TN/222_TN_B_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/493_TN_D_T4T2_WQ.wav', 'path': 'resources/audio/TN/493_TN_D_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/133_TN_B_T1T1_WQ.wav', 'path': 'resources/audio/TN/133_TN_B_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/324_TN_C_T3T1_FS.wav', 'path': 'resources/audio/TN/324_TN_C_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/111_TN_A_T4T2_MQ.wav', 'path': 'resources/audio/TN/111_TN_A_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/463_TN_D_T3T2_MQ.wav', 'path': 'resources/audio/TN/463_TN_D_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/179_TN_B_T2T3_MS.wav', 'path': 'resources/audio/TN/179_TN_B_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/406_TN_D_T1T3_IQ.wav', 'path': 'resources/audio/TN/406_TN_D_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/242_TN_B_T4T3_IS.wav', 'path': 'resources/audio/TN/242_TN_B_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/352_TN_C_T3T4_FQ.wav', 'path': 'resources/audio/TN/352_TN_C_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/149_TN_B_T1T3_WQ.wav', 'path': 'resources/audio/TN/149_TN_B_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/377_TN_C_T4T4_WS.wav', 'path': 'resources/audio/TN/377_TN_C_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/184_TN_B_T2T3_FQ.wav', 'path': 'resources/audio/TN/184_TN_B_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/465_TN_D_T3T3_WS.wav', 'path': 'resources/audio/TN/465_TN_D_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/227_TN_B_T4T1_MS.wav', 'path': 'resources/audio/TN/227_TN_B_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/046_TN_A_T2T2_IQ.wav', 'path': 'resources/audio/TN/046_TN_A_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/489_TN_D_T4T2_WS.wav', 'path': 'resources/audio/TN/489_TN_D_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/325_TN_C_T3T1_WQ.wav', 'path': 'resources/audio/TN/325_TN_C_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/190_TN_B_T2T4_IQ.wav', 'path': 'resources/audio/TN/190_TN_B_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/017_TN_A_T1T3_WS.wav', 'path': 'resources/audio/TN/017_TN_A_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/442_TN_D_T2T4_IS.wav', 'path': 'resources/audio/TN/442_TN_D_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/142_TN_B_T1T2_IQ.wav', 'path': 'resources/audio/TN/142_TN_B_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/435_TN_D_T2T3_MS.wav', 'path': 'resources/audio/TN/435_TN_D_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/358_TN_C_T4T1_IQ.wav', 'path': 'resources/audio/TN/358_TN_C_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/053_TN_A_T2T3_WQ.wav', 'path': 'resources/audio/TN/053_TN_A_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/502_TN_D_T4T3_IQ.wav', 'path': 'resources/audio/TN/502_TN_D_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/129_TN_B_T1T1_WS.wav', 'path': 'resources/audio/TN/129_TN_B_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/301_TN_C_T2T2_WQ.wav', 'path': 'resources/audio/TN/301_TN_C_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/453_TN_D_T3T1_WQ.wav', 'path': 'resources/audio/TN/453_TN_D_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/027_TN_A_T1T4_MS.wav', 'path': 'resources/audio/TN/027_TN_A_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/342_TN_C_T3T3_IQ.wav', 'path': 'resources/audio/TN/342_TN_C_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/415_TN_D_T1T4_MQ.wav', 'path': 'resources/audio/TN/415_TN_D_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/120_TN_A_T4T3_FQ.wav', 'path': 'resources/audio/TN/120_TN_A_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/308_TN_C_T2T3_FS.wav', 'path': 'resources/audio/TN/308_TN_C_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/236_TN_B_T4T2_FS.wav', 'path': 'resources/audio/TN/236_TN_B_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/427_TN_D_T2T2_MS.wav', 'path': 'resources/audio/TN/427_TN_D_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/096_TN_A_T3T4_FQ.wav', 'path': 'resources/audio/TN/096_TN_A_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/253_TN_B_T4T4_WQ.wav', 'path': 'resources/audio/TN/253_TN_B_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/458_TN_D_T3T2_IS.wav', 'path': 'resources/audio/TN/458_TN_D_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/368_TN_C_T4T2_FQ.wav', 'path': 'resources/audio/TN/368_TN_C_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/392_TN_D_T1T1_FQ.wav', 'path': 'resources/audio/TN/392_TN_D_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/106_TN_A_T4T2_IS.wav', 'path': 'resources/audio/TN/106_TN_A_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/404_TN_D_T1T3_FS.wav', 'path': 'resources/audio/TN/404_TN_D_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/194_TN_B_T3T1_IS.wav', 'path': 'resources/audio/TN/194_TN_B_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/319_TN_C_T2T4_MQ.wav', 'path': 'resources/audio/TN/319_TN_C_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/067_TN_A_T3T1_MS.wav', 'path': 'resources/audio/TN/067_TN_A_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/175_TN_B_T2T2_MQ.wav', 'path': 'resources/audio/TN/175_TN_B_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/274_TN_C_T1T3_IS.wav', 'path': 'resources/audio/TN/274_TN_C_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/087_TN_A_T3T3_MQ.wav', 'path': 'resources/audio/TN/087_TN_A_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/282_TN_C_T1T4_IS.wav', 'path': 'resources/audio/TN/282_TN_C_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/124_TN_A_T4T4_FS.wav', 'path': 'resources/audio/TN/124_TN_A_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/168_TN_B_T2T1_FQ.wav', 'path': 'resources/audio/TN/168_TN_B_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/013_TN_A_T1T2_WQ.wav', 'path': 'resources/audio/TN/013_TN_A_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/201_TN_B_T3T2_WS.wav', 'path': 'resources/audio/TN/201_TN_B_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/260_TN_C_T1T1_FS.wav', 'path': 'resources/audio/TN/260_TN_C_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/220_TN_B_T3T4_FS.wav', 'path': 'resources/audio/TN/220_TN_B_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/271_TN_C_T1T2_MQ.wav', 'path': 'resources/audio/TN/271_TN_C_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/103_TN_A_T4T1_MQ.wav', 'path': 'resources/audio/TN/103_TN_A_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/420_TN_D_T2T1_FS.wav', 'path': 'resources/audio/TN/420_TN_D_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/331_TN_C_T3T2_MS.wav', 'path': 'resources/audio/TN/331_TN_C_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/487_TN_D_T4T1_MQ.wav', 'path': 'resources/audio/TN/487_TN_D_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/076_TN_A_T3T2_FS.wav', 'path': 'resources/audio/TN/076_TN_A_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/371_TN_C_T4T3_MS.wav', 'path': 'resources/audio/TN/371_TN_C_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/006_TN_A_T1T1_IQ.wav', 'path': 'resources/audio/TN/006_TN_A_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/215_TN_B_T3T3_MQ.wav', 'path': 'resources/audio/TN/215_TN_B_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/509_TN_D_T4T4_WQ.wav', 'path': 'resources/audio/TN/509_TN_D_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/155_TN_B_T1T4_MS.wav', 'path': 'resources/audio/TN/155_TN_B_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/034_TN_A_T2T1_IS.wav', 'path': 'resources/audio/TN/034_TN_A_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/478_TN_D_T3T4_IQ.wav', 'path': 'resources/audio/TN/478_TN_D_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/057_TN_A_T2T4_WS.wav', 'path': 'resources/audio/TN/057_TN_A_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/400_TN_D_T1T2_FQ.wav', 'path': 'resources/audio/TN/400_TN_D_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/289_TN_C_T2T1_WS.wav', 'path': 'resources/audio/TN/289_TN_C_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/327_TN_C_T3T1_MQ.wav', 'path': 'resources/audio/TN/327_TN_C_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/490_TN_D_T4T2_IS.wav', 'path': 'resources/audio/TN/490_TN_D_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/197_TN_B_T3T1_WQ.wav', 'path': 'resources/audio/TN/197_TN_B_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/018_TN_A_T1T3_IS.wav', 'path': 'resources/audio/TN/018_TN_A_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/445_TN_D_T2T4_WQ.wav', 'path': 'resources/audio/TN/445_TN_D_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/245_TN_B_T4T3_WQ.wav', 'path': 'resources/audio/TN/245_TN_B_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/475_TN_D_T3T4_MS.wav', 'path': 'resources/audio/TN/475_TN_D_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/025_TN_A_T1T4_WS.wav', 'path': 'resources/audio/TN/025_TN_A_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/499_TN_D_T4T3_MS.wav', 'path': 'resources/audio/TN/499_TN_D_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/166_TN_B_T2T1_IQ.wav', 'path': 'resources/audio/TN/166_TN_B_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/268_TN_C_T1T2_FS.wav', 'path': 'resources/audio/TN/268_TN_C_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/084_TN_A_T3T3_FS.wav', 'path': 'resources/audio/TN/084_TN_A_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/355_TN_C_T4T1_MS.wav', 'path': 'resources/audio/TN/355_TN_C_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/390_TN_D_T1T1_IQ.wav', 'path': 'resources/audio/TN/390_TN_D_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/339_TN_C_T3T3_MS.wav', 'path': 'resources/audio/TN/339_TN_C_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/058_TN_A_T2T4_IS.wav', 'path': 'resources/audio/TN/058_TN_A_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/285_TN_C_T1T4_WQ.wav', 'path': 'resources/audio/TN/285_TN_C_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/065_TN_A_T3T1_WS.wav', 'path': 'resources/audio/TN/065_TN_A_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/366_TN_C_T4T2_IQ.wav', 'path': 'resources/audio/TN/366_TN_C_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/172_TN_B_T2T2_FS.wav', 'path': 'resources/audio/TN/172_TN_B_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/277_TN_C_T1T3_WQ.wav', 'path': 'resources/audio/TN/277_TN_C_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/255_TN_B_T4T4_MQ.wav', 'path': 'resources/audio/TN/255_TN_B_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/408_TN_D_T1T3_FQ.wav', 'path': 'resources/audio/TN/408_TN_D_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/369_TN_C_T4T3_WS.wav', 'path': 'resources/audio/TN/369_TN_C_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/139_TN_B_T1T2_MS.wav', 'path': 'resources/audio/TN/139_TN_B_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/461_TN_D_T3T2_WQ.wav', 'path': 'resources/audio/TN/461_TN_D_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/128_TN_A_T4T4_FQ.wav', 'path': 'resources/audio/TN/128_TN_A_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/398_TN_D_T1T2_IQ.wav', 'path': 'resources/audio/TN/398_TN_D_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/202_TN_B_T3T2_IS.wav', 'path': 'resources/audio/TN/202_TN_B_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/055_TN_A_T2T3_MQ.wav', 'path': 'resources/audio/TN/055_TN_A_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/153_TN_B_T1T4_WS.wav', 'path': 'resources/audio/TN/153_TN_B_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/100_TN_A_T4T1_FS.wav', 'path': 'resources/audio/TN/100_TN_A_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/350_TN_C_T3T4_IQ.wav', 'path': 'resources/audio/TN/350_TN_C_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/484_TN_D_T4T1_FS.wav', 'path': 'resources/audio/TN/484_TN_D_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/151_TN_B_T1T3_MQ.wav', 'path': 'resources/audio/TN/151_TN_B_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/109_TN_A_T4T2_WQ.wav', 'path': 'resources/audio/TN/109_TN_A_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/412_TN_D_T1T4_FS.wav', 'path': 'resources/audio/TN/412_TN_D_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/312_TN_C_T2T3_FQ.wav', 'path': 'resources/audio/TN/312_TN_C_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/094_TN_A_T3T4_IQ.wav', 'path': 'resources/audio/TN/094_TN_A_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/225_TN_B_T4T1_WS.wav', 'path': 'resources/audio/TN/225_TN_B_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/043_TN_A_T2T2_MS.wav', 'path': 'resources/audio/TN/043_TN_A_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/264_TN_C_T1T1_FQ.wav', 'path': 'resources/audio/TN/264_TN_C_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/080_TN_A_T3T2_FQ.wav', 'path': 'resources/audio/TN/080_TN_A_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/433_TN_D_T2T3_WS.wav', 'path': 'resources/audio/TN/433_TN_D_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/015_TN_A_T1T2_MQ.wav', 'path': 'resources/audio/TN/015_TN_A_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/303_TN_C_T2T2_MQ.wav', 'path': 'resources/audio/TN/303_TN_C_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/466_TN_D_T3T3_IS.wav', 'path': 'resources/audio/TN/466_TN_D_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/316_TN_C_T2T4_FS.wav', 'path': 'resources/audio/TN/316_TN_C_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/224_TN_B_T3T4_FQ.wav', 'path': 'resources/audio/TN/224_TN_B_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/424_TN_D_T2T1_FQ.wav', 'path': 'resources/audio/TN/424_TN_D_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/378_TN_C_T4T4_IS.wav', 'path': 'resources/audio/TN/378_TN_C_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/187_TN_B_T2T4_MS.wav', 'path': 'resources/audio/TN/187_TN_B_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/455_TN_D_T3T1_MQ.wav', 'path': 'resources/audio/TN/455_TN_D_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/290_TN_C_T2T1_IS.wav', 'path': 'resources/audio/TN/290_TN_C_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/118_TN_A_T4T3_IQ.wav', 'path': 'resources/audio/TN/118_TN_A_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/329_TN_C_T3T2_WS.wav', 'path': 'resources/audio/TN/329_TN_C_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/240_TN_B_T4T2_FQ.wav', 'path': 'resources/audio/TN/240_TN_B_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/003_TN_A_T1T1_MS.wav', 'path': 'resources/audio/TN/003_TN_A_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/182_TN_B_T2T3_IQ.wav', 'path': 'resources/audio/TN/182_TN_B_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/511_TN_D_T4T4_MQ.wav', 'path': 'resources/audio/TN/511_TN_D_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/130_TN_B_T1T1_IS.wav', 'path': 'resources/audio/TN/130_TN_B_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/425_TN_D_T2T2_WS.wav', 'path': 'resources/audio/TN/425_TN_D_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/212_TN_B_T3T3_FS.wav', 'path': 'resources/audio/TN/212_TN_B_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/037_TN_A_T2T1_WQ.wav', 'path': 'resources/audio/TN/037_TN_A_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/263_TN_C_T1T1_MQ.wav', 'path': 'resources/audio/TN/263_TN_C_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/164_TN_B_T2T1_FS.wav', 'path': 'resources/audio/TN/164_TN_B_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/396_TN_D_T1T2_FS.wav', 'path': 'resources/audio/TN/396_TN_D_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/223_TN_B_T3T4_MQ.wav', 'path': 'resources/audio/TN/223_TN_B_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/388_TN_D_T1T1_FS.wav', 'path': 'resources/audio/TN/388_TN_D_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/213_TN_B_T3T3_WQ.wav', 'path': 'resources/audio/TN/213_TN_B_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/360_TN_C_T4T1_FQ.wav', 'path': 'resources/audio/TN/360_TN_C_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/131_TN_B_T1T1_MS.wav', 'path': 'resources/audio/TN/131_TN_B_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/048_TN_A_T2T2_FQ.wav', 'path': 'resources/audio/TN/048_TN_A_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/241_TN_B_T4T3_WS.wav', 'path': 'resources/audio/TN/241_TN_B_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/317_TN_C_T2T4_WQ.wav', 'path': 'resources/audio/TN/317_TN_C_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/019_TN_A_T1T3_MS.wav', 'path': 'resources/audio/TN/019_TN_A_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/239_TN_B_T4T2_MQ.wav', 'path': 'resources/audio/TN/239_TN_B_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/085_TN_A_T3T3_WQ.wav', 'path': 'resources/audio/TN/085_TN_A_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/281_TN_C_T1T4_WS.wav', 'path': 'resources/audio/TN/281_TN_C_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/059_TN_A_T2T4_MS.wav', 'path': 'resources/audio/TN/059_TN_A_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/144_TN_B_T1T2_FQ.wav', 'path': 'resources/audio/TN/144_TN_B_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/050_TN_A_T2T3_IS.wav', 'path': 'resources/audio/TN/050_TN_A_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/322_TN_C_T3T1_IS.wav', 'path': 'resources/audio/TN/322_TN_C_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/158_TN_B_T1T4_IQ.wav', 'path': 'resources/audio/TN/158_TN_B_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/092_TN_A_T3T4_FS.wav', 'path': 'resources/audio/TN/092_TN_A_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/491_TN_D_T4T2_MS.wav', 'path': 'resources/audio/TN/491_TN_D_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/193_TN_B_T3T1_WS.wav', 'path': 'resources/audio/TN/193_TN_B_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/438_TN_D_T2T3_IQ.wav', 'path': 'resources/audio/TN/438_TN_D_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/105_TN_A_T4T2_WS.wav', 'path': 'resources/audio/TN/105_TN_A_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/273_TN_C_T1T3_WS.wav', 'path': 'resources/audio/TN/273_TN_C_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/485_TN_D_T4T1_WQ.wav', 'path': 'resources/audio/TN/485_TN_D_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/008_TN_A_T1T1_FQ.wav', 'path': 'resources/audio/TN/008_TN_A_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/180_TN_B_T2T3_FS.wav', 'path': 'resources/audio/TN/180_TN_B_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/030_TN_A_T1T4_IQ.wav', 'path': 'resources/audio/TN/030_TN_A_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/334_TN_C_T3T2_IQ.wav', 'path': 'resources/audio/TN/334_TN_C_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/423_TN_D_T2T1_MQ.wav', 'path': 'resources/audio/TN/423_TN_D_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/203_TN_B_T3T2_MS.wav', 'path': 'resources/audio/TN/203_TN_B_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/407_TN_D_T1T3_MQ.wav', 'path': 'resources/audio/TN/407_TN_D_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/364_TN_C_T4T2_FS.wav', 'path': 'resources/audio/TN/364_TN_C_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/146_TN_B_T1T3_IS.wav', 'path': 'resources/audio/TN/146_TN_B_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/033_TN_A_T2T1_WS.wav', 'path': 'resources/audio/TN/033_TN_A_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/230_TN_B_T4T1_IQ.wav', 'path': 'resources/audio/TN/230_TN_B_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/298_TN_C_T2T2_IS.wav', 'path': 'resources/audio/TN/298_TN_C_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/070_TN_A_T3T1_IQ.wav', 'path': 'resources/audio/TN/070_TN_A_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/413_TN_D_T1T4_WQ.wav', 'path': 'resources/audio/TN/413_TN_D_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/374_TN_C_T4T3_IQ.wav', 'path': 'resources/audio/TN/374_TN_C_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/457_TN_D_T3T2_WS.wav', 'path': 'resources/audio/TN/457_TN_D_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/116_TN_A_T4T3_FS.wav', 'path': 'resources/audio/TN/116_TN_A_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/467_TN_D_T3T3_MS.wav', 'path': 'resources/audio/TN/467_TN_D_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/127_TN_A_T4T4_MQ.wav', 'path': 'resources/audio/TN/127_TN_A_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/311_TN_C_T2T3_MQ.wav', 'path': 'resources/audio/TN/311_TN_C_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/480_TN_D_T3T4_FQ.wav', 'path': 'resources/audio/TN/480_TN_D_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/379_TN_C_T4T4_MS.wav', 'path': 'resources/audio/TN/379_TN_C_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/173_TN_B_T2T2_WQ.wav', 'path': 'resources/audio/TN/173_TN_B_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/506_TN_D_T4T4_IS.wav', 'path': 'resources/audio/TN/506_TN_D_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/269_TN_C_T1T2_WQ.wav', 'path': 'resources/audio/TN/269_TN_C_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/441_TN_D_T2T4_WS.wav', 'path': 'resources/audio/TN/441_TN_D_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/348_TN_C_T3T4_FS.wav', 'path': 'resources/audio/TN/348_TN_C_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/504_TN_D_T4T3_FQ.wav', 'path': 'resources/audio/TN/504_TN_D_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/291_TN_C_T2T1_MS.wav', 'path': 'resources/audio/TN/291_TN_C_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/079_TN_A_T3T2_MQ.wav', 'path': 'resources/audio/TN/079_TN_A_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/192_TN_B_T2T4_FQ.wav', 'path': 'resources/audio/TN/192_TN_B_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/010_TN_A_T1T2_IS.wav', 'path': 'resources/audio/TN/010_TN_A_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/450_TN_D_T3T1_IS.wav', 'path': 'resources/audio/TN/450_TN_D_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/101_TN_A_T4T1_WQ.wav', 'path': 'resources/audio/TN/101_TN_A_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/430_TN_D_T2T2_IQ.wav', 'path': 'resources/audio/TN/430_TN_D_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/344_TN_C_T3T3_FQ.wav', 'path': 'resources/audio/TN/344_TN_C_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/250_TN_B_T4T4_IS.wav', 'path': 'resources/audio/TN/250_TN_B_T4T4_IS.wav'},
    {'name': 'resources/list2.csv', 'path': 'resources/list2.csv'},
    {'name': 'resources/audio/TN/328_TN_C_T3T1_FQ.wav', 'path': 'resources/audio/TN/328_TN_C_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/012_TN_A_T1T2_FS.wav', 'path': 'resources/audio/TN/012_TN_A_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/247_TN_B_T4T3_MQ.wav', 'path': 'resources/audio/TN/247_TN_B_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/092_TN_A_T3T4_FS.wav', 'path': 'resources/audio/TN/092_TN_A_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/184_TN_B_T2T3_FQ.wav', 'path': 'resources/audio/TN/184_TN_B_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/257_TN_C_T1T1_WS.wav', 'path': 'resources/audio/TN/257_TN_C_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/507_TN_D_T4T4_MS.wav', 'path': 'resources/audio/TN/507_TN_D_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/169_TN_B_T2T2_WS.wav', 'path': 'resources/audio/TN/169_TN_B_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/070_TN_A_T3T1_IQ.wav', 'path': 'resources/audio/TN/070_TN_A_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/164_TN_B_T2T1_FS.wav', 'path': 'resources/audio/TN/164_TN_B_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/400_TN_D_T1T2_FQ.wav', 'path': 'resources/audio/TN/400_TN_D_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/226_TN_B_T4T1_IS.wav', 'path': 'resources/audio/TN/226_TN_B_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/291_TN_C_T2T1_MS.wav', 'path': 'resources/audio/TN/291_TN_C_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/477_TN_D_T3T4_WQ.wav', 'path': 'resources/audio/TN/477_TN_D_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/055_TN_A_T2T3_MQ.wav', 'path': 'resources/audio/TN/055_TN_A_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/146_TN_B_T1T3_IS.wav', 'path': 'resources/audio/TN/146_TN_B_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/457_TN_D_T3T2_WS.wav', 'path': 'resources/audio/TN/457_TN_D_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/318_TN_C_T2T4_IQ.wav', 'path': 'resources/audio/TN/318_TN_C_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/005_TN_A_T1T1_WQ.wav', 'path': 'resources/audio/TN/005_TN_A_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/456_TN_D_T3T1_FQ.wav', 'path': 'resources/audio/TN/456_TN_D_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/025_TN_A_T1T4_WS.wav', 'path': 'resources/audio/TN/025_TN_A_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/364_TN_C_T4T2_FS.wav', 'path': 'resources/audio/TN/364_TN_C_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/468_TN_D_T3T3_FS.wav', 'path': 'resources/audio/TN/468_TN_D_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/118_TN_A_T4T3_IQ.wav', 'path': 'resources/audio/TN/118_TN_A_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/206_TN_B_T3T2_IQ.wav', 'path': 'resources/audio/TN/206_TN_B_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/302_TN_C_T2T2_IQ.wav', 'path': 'resources/audio/TN/302_TN_C_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/121_TN_A_T4T4_WS.wav', 'path': 'resources/audio/TN/121_TN_A_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/436_TN_D_T2T3_FS.wav', 'path': 'resources/audio/TN/436_TN_D_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/223_TN_B_T3T4_MQ.wav', 'path': 'resources/audio/TN/223_TN_B_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/271_TN_C_T1T2_MQ.wav', 'path': 'resources/audio/TN/271_TN_C_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/034_TN_A_T2T1_IS.wav', 'path': 'resources/audio/TN/034_TN_A_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/160_TN_B_T1T4_FQ.wav', 'path': 'resources/audio/TN/160_TN_B_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/305_TN_C_T2T3_WS.wav', 'path': 'resources/audio/TN/305_TN_C_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/415_TN_D_T1T4_MQ.wav', 'path': 'resources/audio/TN/415_TN_D_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/112_TN_A_T4T2_FQ.wav', 'path': 'resources/audio/TN/112_TN_A_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/139_TN_B_T1T2_MS.wav', 'path': 'resources/audio/TN/139_TN_B_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/341_TN_C_T3T3_WQ.wav', 'path': 'resources/audio/TN/341_TN_C_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/019_TN_A_T1T3_MS.wav', 'path': 'resources/audio/TN/019_TN_A_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/254_TN_B_T4T4_IQ.wav', 'path': 'resources/audio/TN/254_TN_B_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/406_TN_D_T1T3_IQ.wav', 'path': 'resources/audio/TN/406_TN_D_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/099_TN_A_T4T1_MS.wav', 'path': 'resources/audio/TN/099_TN_A_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/330_TN_C_T3T2_IS.wav', 'path': 'resources/audio/TN/330_TN_C_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/423_TN_D_T2T1_MQ.wav', 'path': 'resources/audio/TN/423_TN_D_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/237_TN_B_T4T2_WQ.wav', 'path': 'resources/audio/TN/237_TN_B_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/347_TN_C_T3T4_MS.wav', 'path': 'resources/audio/TN/347_TN_C_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/490_TN_D_T4T2_IS.wav', 'path': 'resources/audio/TN/490_TN_D_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/045_TN_A_T2T2_WQ.wav', 'path': 'resources/audio/TN/045_TN_A_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/282_TN_C_T1T4_IS.wav', 'path': 'resources/audio/TN/282_TN_C_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/211_TN_B_T3T3_MS.wav', 'path': 'resources/audio/TN/211_TN_B_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/380_TN_C_T4T4_FS.wav', 'path': 'resources/audio/TN/380_TN_C_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/390_TN_D_T1T1_IQ.wav', 'path': 'resources/audio/TN/390_TN_D_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/082_TN_A_T3T3_IS.wav', 'path': 'resources/audio/TN/082_TN_A_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/376_TN_C_T4T3_FQ.wav', 'path': 'resources/audio/TN/376_TN_C_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/064_TN_A_T2T4_FQ.wav', 'path': 'resources/audio/TN/064_TN_A_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/497_TN_D_T4T3_WS.wav', 'path': 'resources/audio/TN/497_TN_D_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/079_TN_A_T3T2_MQ.wav', 'path': 'resources/audio/TN/079_TN_A_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/442_TN_D_T2T4_IS.wav', 'path': 'resources/audio/TN/442_TN_D_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/277_TN_C_T1T3_WQ.wav', 'path': 'resources/audio/TN/277_TN_C_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/189_TN_B_T2T4_WQ.wav', 'path': 'resources/audio/TN/189_TN_B_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/485_TN_D_T4T1_WQ.wav', 'path': 'resources/audio/TN/485_TN_D_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/132_TN_B_T1T1_FS.wav', 'path': 'resources/audio/TN/132_TN_B_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/427_TN_D_T2T2_MS.wav', 'path': 'resources/audio/TN/427_TN_D_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/193_TN_B_T3T1_WS.wav', 'path': 'resources/audio/TN/193_TN_B_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/359_TN_C_T4T1_MQ.wav', 'path': 'resources/audio/TN/359_TN_C_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/472_TN_D_T3T3_FQ.wav', 'path': 'resources/audio/TN/472_TN_D_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/265_TN_C_T1T2_WS.wav', 'path': 'resources/audio/TN/265_TN_C_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/087_TN_A_T3T3_MQ.wav', 'path': 'resources/audio/TN/087_TN_A_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/261_TN_C_T1T1_WQ.wav', 'path': 'resources/audio/TN/261_TN_C_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/115_TN_A_T4T3_MS.wav', 'path': 'resources/audio/TN/115_TN_A_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/197_TN_B_T3T1_WQ.wav', 'path': 'resources/audio/TN/197_TN_B_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/042_TN_A_T2T2_IS.wav', 'path': 'resources/audio/TN/042_TN_A_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/387_TN_D_T1T1_MS.wav', 'path': 'resources/audio/TN/387_TN_D_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/368_TN_C_T4T2_FQ.wav', 'path': 'resources/audio/TN/368_TN_C_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/151_TN_B_T1T3_MQ.wav', 'path': 'resources/audio/TN/151_TN_B_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/495_TN_D_T4T2_MQ.wav', 'path': 'resources/audio/TN/495_TN_D_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/274_TN_C_T1T3_IS.wav', 'path': 'resources/audio/TN/274_TN_C_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/073_TN_A_T3T2_WS.wav', 'path': 'resources/audio/TN/073_TN_A_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/251_TN_B_T4T4_MS.wav', 'path': 'resources/audio/TN/251_TN_B_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/335_TN_C_T3T2_MQ.wav', 'path': 'resources/audio/TN/335_TN_C_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/039_TN_A_T2T1_MQ.wav', 'path': 'resources/audio/TN/039_TN_A_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/409_TN_D_T1T4_WS.wav', 'path': 'resources/audio/TN/409_TN_D_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/173_TN_B_T2T2_WQ.wav', 'path': 'resources/audio/TN/173_TN_B_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/348_TN_C_T3T4_FS.wav', 'path': 'resources/audio/TN/348_TN_C_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/398_TN_D_T1T2_IQ.wav', 'path': 'resources/audio/TN/398_TN_D_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/096_TN_A_T3T4_FQ.wav', 'path': 'resources/audio/TN/096_TN_A_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/136_TN_B_T1T1_FQ.wav', 'path': 'resources/audio/TN/136_TN_B_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/067_TN_A_T3T1_MS.wav', 'path': 'resources/audio/TN/067_TN_A_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/287_TN_C_T1T4_MQ.wav', 'path': 'resources/audio/TN/287_TN_C_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/049_TN_A_T2T3_WS.wav', 'path': 'resources/audio/TN/049_TN_A_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/374_TN_C_T4T3_IQ.wav', 'path': 'resources/audio/TN/374_TN_C_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/461_TN_D_T3T2_WQ.wav', 'path': 'resources/audio/TN/461_TN_D_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/292_TN_C_T2T1_FS.wav', 'path': 'resources/audio/TN/292_TN_C_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/140_TN_B_T1T2_FS.wav', 'path': 'resources/audio/TN/140_TN_B_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/417_TN_D_T2T1_WS.wav', 'path': 'resources/audio/TN/417_TN_D_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/125_TN_A_T4T4_WQ.wav', 'path': 'resources/audio/TN/125_TN_A_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/182_TN_B_T2T3_IQ.wav', 'path': 'resources/audio/TN/182_TN_B_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/100_TN_A_T4T1_FS.wav', 'path': 'resources/audio/TN/100_TN_A_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/326_TN_C_T3T1_IQ.wav', 'path': 'resources/audio/TN/326_TN_C_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/110_TN_A_T4T2_IQ.wav', 'path': 'resources/audio/TN/110_TN_A_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/474_TN_D_T3T4_IS.wav', 'path': 'resources/audio/TN/474_TN_D_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/384_TN_C_T4T4_FQ.wav', 'path': 'resources/audio/TN/384_TN_C_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/203_TN_B_T3T2_MS.wav', 'path': 'resources/audio/TN/203_TN_B_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/428_TN_D_T2T2_FS.wav', 'path': 'resources/audio/TN/428_TN_D_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/158_TN_B_T1T4_IQ.wav', 'path': 'resources/audio/TN/158_TN_B_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/482_TN_D_T4T1_IS.wav', 'path': 'resources/audio/TN/482_TN_D_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/299_TN_C_T2T2_MS.wav', 'path': 'resources/audio/TN/299_TN_C_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/029_TN_A_T1T4_WQ.wav', 'path': 'resources/audio/TN/029_TN_A_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/186_TN_B_T2T4_IS.wav', 'path': 'resources/audio/TN/186_TN_B_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/403_TN_D_T1T3_MS.wav', 'path': 'resources/audio/TN/403_TN_D_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/309_TN_C_T2T3_WQ.wav', 'path': 'resources/audio/TN/309_TN_C_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/454_TN_D_T3T1_IQ.wav', 'path': 'resources/audio/TN/454_TN_D_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/241_TN_B_T4T3_WS.wav', 'path': 'resources/audio/TN/241_TN_B_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/020_TN_A_T1T3_FS.wav', 'path': 'resources/audio/TN/020_TN_A_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/447_TN_D_T2T4_MQ.wav', 'path': 'resources/audio/TN/447_TN_D_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/217_TN_B_T3T4_WS.wav', 'path': 'resources/audio/TN/217_TN_B_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/016_TN_A_T1T2_FQ.wav', 'path': 'resources/audio/TN/016_TN_A_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/338_TN_C_T3T3_IS.wav', 'path': 'resources/audio/TN/338_TN_C_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/234_TN_B_T4T2_IS.wav', 'path': 'resources/audio/TN/234_TN_B_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/062_TN_A_T2T4_IQ.wav', 'path': 'resources/audio/TN/062_TN_A_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/508_TN_D_T4T4_FS.wav', 'path': 'resources/audio/TN/508_TN_D_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/168_TN_B_T2T1_FQ.wav', 'path': 'resources/audio/TN/168_TN_B_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/501_TN_D_T4T3_WQ.wav', 'path': 'resources/audio/TN/501_TN_D_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/315_TN_C_T2T4_MS.wav', 'path': 'resources/audio/TN/315_TN_C_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/231_TN_B_T4T1_MQ.wav', 'path': 'resources/audio/TN/231_TN_B_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/440_TN_D_T2T3_FQ.wav', 'path': 'resources/audio/TN/440_TN_D_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/353_TN_C_T4T1_WS.wav', 'path': 'resources/audio/TN/353_TN_C_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/212_TN_B_T3T3_FS.wav', 'path': 'resources/audio/TN/212_TN_B_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/002_TN_A_T1T1_IS.wav', 'path': 'resources/audio/TN/002_TN_A_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/424_TN_D_T2T1_FQ.wav', 'path': 'resources/audio/TN/424_TN_D_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/154_TN_B_T1T4_IS.wav', 'path': 'resources/audio/TN/154_TN_B_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/043_TN_A_T2T2_MS.wav', 'path': 'resources/audio/TN/043_TN_A_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/272_TN_C_T1T2_FQ.wav', 'path': 'resources/audio/TN/272_TN_C_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/126_TN_A_T4T4_IQ.wav', 'path': 'resources/audio/TN/126_TN_A_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/187_TN_B_T2T4_MS.wav', 'path': 'resources/audio/TN/187_TN_B_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/462_TN_D_T3T2_IQ.wav', 'path': 'resources/audio/TN/462_TN_D_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/133_TN_B_T1T1_WQ.wav', 'path': 'resources/audio/TN/133_TN_B_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/303_TN_C_T2T2_MQ.wav', 'path': 'resources/audio/TN/303_TN_C_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/483_TN_D_T4T1_MS.wav', 'path': 'resources/audio/TN/483_TN_D_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/262_TN_C_T1T1_IQ.wav', 'path': 'resources/audio/TN/262_TN_C_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/492_TN_D_T4T2_FS.wav', 'path': 'resources/audio/TN/492_TN_D_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/345_TN_C_T3T4_WS.wav', 'path': 'resources/audio/TN/345_TN_C_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/228_TN_B_T4T1_FS.wav', 'path': 'resources/audio/TN/228_TN_B_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/013_TN_A_T1T2_WQ.wav', 'path': 'resources/audio/TN/013_TN_A_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/450_TN_D_T3T1_IS.wav', 'path': 'resources/audio/TN/450_TN_D_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/036_TN_A_T2T1_FS.wav', 'path': 'resources/audio/TN/036_TN_A_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/469_TN_D_T3T3_WQ.wav', 'path': 'resources/audio/TN/469_TN_D_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/365_TN_C_T4T2_WQ.wav', 'path': 'resources/audio/TN/365_TN_C_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/071_TN_A_T3T1_MQ.wav', 'path': 'resources/audio/TN/071_TN_A_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/178_TN_B_T2T3_IS.wav', 'path': 'resources/audio/TN/178_TN_B_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/502_TN_D_T4T3_IQ.wav', 'path': 'resources/audio/TN/502_TN_D_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/080_TN_A_T3T2_FQ.wav', 'path': 'resources/audio/TN/080_TN_A_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/174_TN_B_T2T2_IQ.wav', 'path': 'resources/audio/TN/174_TN_B_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/322_TN_C_T3T1_IS.wav', 'path': 'resources/audio/TN/322_TN_C_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/017_TN_A_T1T3_WS.wav', 'path': 'resources/audio/TN/017_TN_A_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/475_TN_D_T3T4_MS.wav', 'path': 'resources/audio/TN/475_TN_D_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/119_TN_A_T4T3_MQ.wav', 'path': 'resources/audio/TN/119_TN_A_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/137_TN_B_T1T2_WS.wav', 'path': 'resources/audio/TN/137_TN_B_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/425_TN_D_T2T2_WS.wav', 'path': 'resources/audio/TN/425_TN_D_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/148_TN_B_T1T3_FS.wav', 'path': 'resources/audio/TN/148_TN_B_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/056_TN_A_T2T3_FQ.wav', 'path': 'resources/audio/TN/056_TN_A_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/255_TN_B_T4T4_MQ.wav', 'path': 'resources/audio/TN/255_TN_B_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/310_TN_C_T2T3_IQ.wav', 'path': 'resources/audio/TN/310_TN_C_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/505_TN_D_T4T4_WS.wav', 'path': 'resources/audio/TN/505_TN_D_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/165_TN_B_T2T1_WQ.wav', 'path': 'resources/audio/TN/165_TN_B_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/030_TN_A_T1T4_IQ.wav', 'path': 'resources/audio/TN/030_TN_A_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/339_TN_C_T3T3_MS.wav', 'path': 'resources/audio/TN/339_TN_C_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/407_TN_D_T1T3_MQ.wav', 'path': 'resources/audio/TN/407_TN_D_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/381_TN_C_T4T4_WQ.wav', 'path': 'resources/audio/TN/381_TN_C_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/394_TN_D_T1T2_IS.wav', 'path': 'resources/audio/TN/394_TN_D_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/289_TN_C_T2T1_WS.wav', 'path': 'resources/audio/TN/289_TN_C_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/248_TN_B_T4T3_FQ.wav', 'path': 'resources/audio/TN/248_TN_B_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/416_TN_D_T1T4_FQ.wav', 'path': 'resources/audio/TN/416_TN_D_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/332_TN_C_T3T2_FS.wav', 'path': 'resources/audio/TN/332_TN_C_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/097_TN_A_T4T1_WS.wav', 'path': 'resources/audio/TN/097_TN_A_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/284_TN_C_T1T4_FS.wav', 'path': 'resources/audio/TN/284_TN_C_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/093_TN_A_T3T4_WQ.wav', 'path': 'resources/audio/TN/093_TN_A_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/275_TN_C_T1T3_MS.wav', 'path': 'resources/audio/TN/275_TN_C_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/224_TN_B_T3T4_FQ.wav', 'path': 'resources/audio/TN/224_TN_B_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/370_TN_C_T4T3_IS.wav', 'path': 'resources/audio/TN/370_TN_C_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/198_TN_B_T3T1_IQ.wav', 'path': 'resources/audio/TN/198_TN_B_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/003_TN_A_T1T1_MS.wav', 'path': 'resources/audio/TN/003_TN_A_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/437_TN_D_T2T3_WQ.wav', 'path': 'resources/audio/TN/437_TN_D_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/106_TN_A_T4T2_IS.wav', 'path': 'resources/audio/TN/106_TN_A_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/209_TN_B_T3T3_WS.wav', 'path': 'resources/audio/TN/209_TN_B_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/319_TN_C_T2T4_MQ.wav', 'path': 'resources/audio/TN/319_TN_C_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/391_TN_D_T1T1_MQ.wav', 'path': 'resources/audio/TN/391_TN_D_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/058_TN_A_T2T4_IS.wav', 'path': 'resources/audio/TN/058_TN_A_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/207_TN_B_T3T2_MQ.wav', 'path': 'resources/audio/TN/207_TN_B_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/360_TN_C_T4T1_FQ.wav', 'path': 'resources/audio/TN/360_TN_C_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/084_TN_A_T3T3_FS.wav', 'path': 'resources/audio/TN/084_TN_A_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/444_TN_D_T2T4_FS.wav', 'path': 'resources/audio/TN/444_TN_D_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/235_TN_B_T4T2_MS.wav', 'path': 'resources/audio/TN/235_TN_B_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/057_TN_A_T2T4_WS.wav', 'path': 'resources/audio/TN/057_TN_A_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/243_TN_B_T4T3_MS.wav', 'path': 'resources/audio/TN/243_TN_B_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/008_TN_A_T1T1_FQ.wav', 'path': 'resources/audio/TN/008_TN_A_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/240_TN_B_T4T2_FQ.wav', 'path': 'resources/audio/TN/240_TN_B_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/267_TN_C_T1T2_MS.wav', 'path': 'resources/audio/TN/267_TN_C_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/192_TN_B_T2T4_FQ.wav', 'path': 'resources/audio/TN/192_TN_B_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/500_TN_D_T4T3_FS.wav', 'path': 'resources/audio/TN/500_TN_D_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/308_TN_C_T2T3_FS.wav', 'path': 'resources/audio/TN/308_TN_C_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/494_TN_D_T4T2_IQ.wav', 'path': 'resources/audio/TN/494_TN_D_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/095_TN_A_T3T4_MQ.wav', 'path': 'resources/audio/TN/095_TN_A_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/506_TN_D_T4T4_IS.wav', 'path': 'resources/audio/TN/506_TN_D_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/075_TN_A_T3T2_MS.wav', 'path': 'resources/audio/TN/075_TN_A_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/355_TN_C_T4T1_MS.wav', 'path': 'resources/audio/TN/355_TN_C_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/405_TN_D_T1T3_WQ.wav', 'path': 'resources/audio/TN/405_TN_D_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/369_TN_C_T4T3_WS.wav', 'path': 'resources/audio/TN/369_TN_C_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/069_TN_A_T3T1_WQ.wav', 'path': 'resources/audio/TN/069_TN_A_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/419_TN_D_T2T1_MS.wav', 'path': 'resources/audio/TN/419_TN_D_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/086_TN_A_T3T3_IQ.wav', 'path': 'resources/audio/TN/086_TN_A_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/411_TN_D_T1T4_MS.wav', 'path': 'resources/audio/TN/411_TN_D_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/124_TN_A_T4T4_FS.wav', 'path': 'resources/audio/TN/124_TN_A_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/393_TN_D_T1T2_WS.wav', 'path': 'resources/audio/TN/393_TN_D_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/301_TN_C_T2T2_WQ.wav', 'path': 'resources/audio/TN/301_TN_C_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/018_TN_A_T1T3_IS.wav', 'path': 'resources/audio/TN/018_TN_A_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/219_TN_B_T3T4_MS.wav', 'path': 'resources/audio/TN/219_TN_B_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/280_TN_C_T1T3_FQ.wav', 'path': 'resources/audio/TN/280_TN_C_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/471_TN_D_T3T3_MQ.wav', 'path': 'resources/audio/TN/471_TN_D_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/138_TN_B_T1T2_IS.wav', 'path': 'resources/audio/TN/138_TN_B_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/334_TN_C_T3T2_IQ.wav', 'path': 'resources/audio/TN/334_TN_C_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/167_TN_B_T2T1_MQ.wav', 'path': 'resources/audio/TN/167_TN_B_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/028_TN_A_T1T4_FS.wav', 'path': 'resources/audio/TN/028_TN_A_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/177_TN_B_T2T3_WS.wav', 'path': 'resources/audio/TN/177_TN_B_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/015_TN_A_T1T2_MQ.wav', 'path': 'resources/audio/TN/015_TN_A_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/446_TN_D_T2T4_IQ.wav', 'path': 'resources/audio/TN/446_TN_D_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/210_TN_B_T3T3_IS.wav', 'path': 'resources/audio/TN/210_TN_B_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/117_TN_A_T4T3_WQ.wav', 'path': 'resources/audio/TN/117_TN_A_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/346_TN_C_T3T4_IS.wav', 'path': 'resources/audio/TN/346_TN_C_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/048_TN_A_T2T2_FQ.wav', 'path': 'resources/audio/TN/048_TN_A_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/135_TN_B_T1T1_MQ.wav', 'path': 'resources/audio/TN/135_TN_B_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/460_TN_D_T3T2_FS.wav', 'path': 'resources/audio/TN/460_TN_D_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/105_TN_A_T4T2_WS.wav', 'path': 'resources/audio/TN/105_TN_A_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/260_TN_C_T1T1_FS.wav', 'path': 'resources/audio/TN/260_TN_C_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/439_TN_D_T2T3_MQ.wav', 'path': 'resources/audio/TN/439_TN_D_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/196_TN_B_T3T1_FS.wav', 'path': 'resources/audio/TN/196_TN_B_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/038_TN_A_T2T1_IQ.wav', 'path': 'resources/audio/TN/038_TN_A_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/367_TN_C_T4T2_MQ.wav', 'path': 'resources/audio/TN/367_TN_C_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/480_TN_D_T3T4_FQ.wav', 'path': 'resources/audio/TN/480_TN_D_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/098_TN_A_T4T1_IS.wav', 'path': 'resources/audio/TN/098_TN_A_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/150_TN_B_T1T3_IQ.wav', 'path': 'resources/audio/TN/150_TN_B_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/488_TN_D_T4T1_FQ.wav', 'path': 'resources/audio/TN/488_TN_D_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/153_TN_B_T1T4_WS.wav', 'path': 'resources/audio/TN/153_TN_B_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/344_TN_C_T3T3_FQ.wav', 'path': 'resources/audio/TN/344_TN_C_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/172_TN_B_T2T2_FS.wav', 'path': 'resources/audio/TN/172_TN_B_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/383_TN_C_T4T4_MQ.wav', 'path': 'resources/audio/TN/383_TN_C_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/449_TN_D_T3T1_WS.wav', 'path': 'resources/audio/TN/449_TN_D_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/051_TN_A_T2T3_MS.wav', 'path': 'resources/audio/TN/051_TN_A_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/286_TN_C_T1T4_IQ.wav', 'path': 'resources/audio/TN/286_TN_C_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/230_TN_B_T4T1_IQ.wav', 'path': 'resources/audio/TN/230_TN_B_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/321_TN_C_T3T1_WS.wav', 'path': 'resources/audio/TN/321_TN_C_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/253_TN_B_T4T4_WQ.wav', 'path': 'resources/audio/TN/253_TN_B_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/426_TN_D_T2T2_IS.wav', 'path': 'resources/audio/TN/426_TN_D_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/205_TN_B_T3T2_WQ.wav', 'path': 'resources/audio/TN/205_TN_B_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/290_TN_C_T2T1_IS.wav', 'path': 'resources/audio/TN/290_TN_C_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/389_TN_D_T1T1_WQ.wav', 'path': 'resources/audio/TN/389_TN_D_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/317_TN_C_T2T4_WQ.wav', 'path': 'resources/audio/TN/317_TN_C_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/144_TN_B_T1T2_FQ.wav', 'path': 'resources/audio/TN/144_TN_B_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/323_TN_C_T3T1_MS.wav', 'path': 'resources/audio/TN/323_TN_C_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/047_TN_A_T2T2_MQ.wav', 'path': 'resources/audio/TN/047_TN_A_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/388_TN_D_T1T1_FS.wav', 'path': 'resources/audio/TN/388_TN_D_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/122_TN_A_T4T4_IS.wav', 'path': 'resources/audio/TN/122_TN_A_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/300_TN_C_T2T2_FS.wav', 'path': 'resources/audio/TN/300_TN_C_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/221_TN_B_T3T4_WQ.wav', 'path': 'resources/audio/TN/221_TN_B_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/438_TN_D_T2T3_IQ.wav', 'path': 'resources/audio/TN/438_TN_D_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/371_TN_C_T4T3_MS.wav', 'path': 'resources/audio/TN/371_TN_C_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/166_TN_B_T2T1_IQ.wav', 'path': 'resources/audio/TN/166_TN_B_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/014_TN_A_T1T2_IQ.wav', 'path': 'resources/audio/TN/014_TN_A_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/329_TN_C_T3T2_WS.wav', 'path': 'resources/audio/TN/329_TN_C_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/512_TN_D_T4T4_FQ.wav', 'path': 'resources/audio/TN/512_TN_D_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/179_TN_B_T2T3_MS.wav', 'path': 'resources/audio/TN/179_TN_B_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/352_TN_C_T3T4_FQ.wav', 'path': 'resources/audio/TN/352_TN_C_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/116_TN_A_T4T3_FS.wav', 'path': 'resources/audio/TN/116_TN_A_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/194_TN_B_T3T1_IS.wav', 'path': 'resources/audio/TN/194_TN_B_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/024_TN_A_T1T3_FQ.wav', 'path': 'resources/audio/TN/024_TN_A_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/487_TN_D_T4T1_MQ.wav', 'path': 'resources/audio/TN/487_TN_D_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/281_TN_C_T1T4_WS.wav', 'path': 'resources/audio/TN/281_TN_C_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/191_TN_B_T2T4_MQ.wav', 'path': 'resources/audio/TN/191_TN_B_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/343_TN_C_T3T3_MQ.wav', 'path': 'resources/audio/TN/343_TN_C_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/007_TN_A_T1T1_MQ.wav', 'path': 'resources/audio/TN/007_TN_A_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/489_TN_D_T4T2_WS.wav', 'path': 'resources/audio/TN/489_TN_D_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/059_TN_A_T2T4_MS.wav', 'path': 'resources/audio/TN/059_TN_A_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/225_TN_B_T4T1_WS.wav', 'path': 'resources/audio/TN/225_TN_B_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/269_TN_C_T1T2_WQ.wav', 'path': 'resources/audio/TN/269_TN_C_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/204_TN_B_T3T2_FS.wav', 'path': 'resources/audio/TN/204_TN_B_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/498_TN_D_T4T3_IS.wav', 'path': 'resources/audio/TN/498_TN_D_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/077_TN_A_T3T2_WQ.wav', 'path': 'resources/audio/TN/077_TN_A_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/421_TN_D_T2T1_WQ.wav', 'path': 'resources/audio/TN/421_TN_D_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/107_TN_A_T4T2_MS.wav', 'path': 'resources/audio/TN/107_TN_A_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/296_TN_C_T2T1_FQ.wav', 'path': 'resources/audio/TN/296_TN_C_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/094_TN_A_T3T4_IQ.wav', 'path': 'resources/audio/TN/094_TN_A_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/306_TN_C_T2T3_IS.wav', 'path': 'resources/audio/TN/306_TN_C_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/145_TN_B_T1T3_WS.wav', 'path': 'resources/audio/TN/145_TN_B_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/451_TN_D_T3T1_MS.wav', 'path': 'resources/audio/TN/451_TN_D_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/053_TN_A_T2T3_WQ.wav', 'path': 'resources/audio/TN/053_TN_A_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/279_TN_C_T1T3_MQ.wav', 'path': 'resources/audio/TN/279_TN_C_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/252_TN_B_T4T4_FS.wav', 'path': 'resources/audio/TN/252_TN_B_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/458_TN_D_T3T2_IS.wav', 'path': 'resources/audio/TN/458_TN_D_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/134_TN_B_T1T1_IQ.wav', 'path': 'resources/audio/TN/134_TN_B_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/104_TN_A_T4T1_FQ.wav', 'path': 'resources/audio/TN/104_TN_A_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/404_TN_D_T1T3_FS.wav', 'path': 'resources/audio/TN/404_TN_D_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/382_TN_C_T4T4_IQ.wav', 'path': 'resources/audio/TN/382_TN_C_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/170_TN_B_T2T2_IS.wav', 'path': 'resources/audio/TN/170_TN_B_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/258_TN_C_T1T1_IS.wav', 'path': 'resources/audio/TN/258_TN_C_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/441_TN_D_T2T4_WS.wav', 'path': 'resources/audio/TN/441_TN_D_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/366_TN_C_T4T2_IQ.wav', 'path': 'resources/audio/TN/366_TN_C_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/432_TN_D_T2T2_FQ.wav', 'path': 'resources/audio/TN/432_TN_D_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/081_TN_A_T3T3_WS.wav', 'path': 'resources/audio/TN/081_TN_A_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/155_TN_B_T1T4_MS.wav', 'path': 'resources/audio/TN/155_TN_B_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/470_TN_D_T3T3_IQ.wav', 'path': 'resources/audio/TN/470_TN_D_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/239_TN_B_T4T2_MQ.wav', 'path': 'resources/audio/TN/239_TN_B_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/068_TN_A_T3T1_FS.wav', 'path': 'resources/audio/TN/068_TN_A_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/413_TN_D_T1T4_WQ.wav', 'path': 'resources/audio/TN/413_TN_D_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/316_TN_C_T2T4_FS.wav', 'path': 'resources/audio/TN/316_TN_C_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/395_TN_D_T1T2_MS.wav', 'path': 'resources/audio/TN/395_TN_D_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/245_TN_B_T4T3_WQ.wav', 'path': 'resources/audio/TN/245_TN_B_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/033_TN_A_T2T1_WS.wav', 'path': 'resources/audio/TN/033_TN_A_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/357_TN_C_T4T1_WQ.wav', 'path': 'resources/audio/TN/357_TN_C_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/479_TN_D_T3T4_MQ.wav', 'path': 'resources/audio/TN/479_TN_D_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/026_TN_A_T1T4_IS.wav', 'path': 'resources/audio/TN/026_TN_A_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/216_TN_B_T3T3_FQ.wav', 'path': 'resources/audio/TN/216_TN_B_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/264_TN_C_T1T1_FQ.wav', 'path': 'resources/audio/TN/264_TN_C_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/443_TN_D_T2T4_MS.wav', 'path': 'resources/audio/TN/443_TN_D_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/157_TN_B_T1T4_WQ.wav', 'path': 'resources/audio/TN/157_TN_B_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/083_TN_A_T3T3_MS.wav', 'path': 'resources/audio/TN/083_TN_A_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/190_TN_B_T2T4_IQ.wav', 'path': 'resources/audio/TN/190_TN_B_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/397_TN_D_T1T2_WQ.wav', 'path': 'resources/audio/TN/397_TN_D_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/181_TN_B_T2T3_WQ.wav', 'path': 'resources/audio/TN/181_TN_B_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/089_TN_A_T3T4_WS.wav', 'path': 'resources/audio/TN/089_TN_A_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/504_TN_D_T4T3_FQ.wav', 'path': 'resources/audio/TN/504_TN_D_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/076_TN_A_T3T2_FS.wav', 'path': 'resources/audio/TN/076_TN_A_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/361_TN_C_T4T2_WS.wav', 'path': 'resources/audio/TN/361_TN_C_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/386_TN_D_T1T1_IS.wav', 'path': 'resources/audio/TN/386_TN_D_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/109_TN_A_T4T2_WQ.wav', 'path': 'resources/audio/TN/109_TN_A_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/147_TN_B_T1T3_MS.wav', 'path': 'resources/audio/TN/147_TN_B_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/295_TN_C_T2T1_MQ.wav', 'path': 'resources/audio/TN/295_TN_C_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/478_TN_D_T3T4_IQ.wav', 'path': 'resources/audio/TN/478_TN_D_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/268_TN_C_T1T2_FS.wav', 'path': 'resources/audio/TN/268_TN_C_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/114_TN_A_T4T3_IS.wav', 'path': 'resources/audio/TN/114_TN_A_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/431_TN_D_T2T2_MQ.wav', 'path': 'resources/audio/TN/431_TN_D_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/129_TN_B_T1T1_WS.wav', 'path': 'resources/audio/TN/129_TN_B_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/511_TN_D_T4T4_MQ.wav', 'path': 'resources/audio/TN/511_TN_D_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/066_TN_A_T3T1_IS.wav', 'path': 'resources/audio/TN/066_TN_A_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/377_TN_C_T4T4_WS.wav', 'path': 'resources/audio/TN/377_TN_C_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/200_TN_B_T3T1_FQ.wav', 'path': 'resources/audio/TN/200_TN_B_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/278_TN_C_T1T3_IQ.wav', 'path': 'resources/audio/TN/278_TN_C_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/491_TN_D_T4T2_MS.wav', 'path': 'resources/audio/TN/491_TN_D_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/331_TN_C_T3T2_MS.wav', 'path': 'resources/audio/TN/331_TN_C_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/061_TN_A_T2T4_WQ.wav', 'path': 'resources/audio/TN/061_TN_A_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/143_TN_B_T1T2_MQ.wav', 'path': 'resources/audio/TN/143_TN_B_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/314_TN_C_T2T4_IS.wav', 'path': 'resources/audio/TN/314_TN_C_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/250_TN_B_T4T4_IS.wav', 'path': 'resources/audio/TN/250_TN_B_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/006_TN_A_T1T1_IQ.wav', 'path': 'resources/audio/TN/006_TN_A_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/420_TN_D_T2T1_FS.wav', 'path': 'resources/audio/TN/420_TN_D_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/032_TN_A_T1T4_FQ.wav', 'path': 'resources/audio/TN/032_TN_A_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/325_TN_C_T3T1_WQ.wav', 'path': 'resources/audio/TN/325_TN_C_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/052_TN_A_T2T3_FS.wav', 'path': 'resources/audio/TN/052_TN_A_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/412_TN_D_T1T4_FS.wav', 'path': 'resources/audio/TN/412_TN_D_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/244_TN_B_T4T3_FS.wav', 'path': 'resources/audio/TN/244_TN_B_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/046_TN_A_T2T2_IQ.wav', 'path': 'resources/audio/TN/046_TN_A_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/220_TN_B_T3T4_FS.wav', 'path': 'resources/audio/TN/220_TN_B_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/356_TN_C_T4T1_FS.wav', 'path': 'resources/audio/TN/356_TN_C_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/202_TN_B_T3T2_IS.wav', 'path': 'resources/audio/TN/202_TN_B_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/023_TN_A_T1T3_MQ.wav', 'path': 'resources/audio/TN/023_TN_A_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/342_TN_C_T3T3_IQ.wav', 'path': 'resources/audio/TN/342_TN_C_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/486_TN_D_T4T1_IQ.wav', 'path': 'resources/audio/TN/486_TN_D_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/298_TN_C_T2T2_IS.wav', 'path': 'resources/audio/TN/298_TN_C_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/227_TN_B_T4T1_MS.wav', 'path': 'resources/audio/TN/227_TN_B_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/433_TN_D_T2T3_WS.wav', 'path': 'resources/audio/TN/433_TN_D_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/351_TN_C_T3T4_MQ.wav', 'path': 'resources/audio/TN/351_TN_C_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/009_TN_A_T1T2_WS.wav', 'path': 'resources/audio/TN/009_TN_A_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/373_TN_C_T4T3_WQ.wav', 'path': 'resources/audio/TN/373_TN_C_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/035_TN_A_T2T1_MS.wav', 'path': 'resources/audio/TN/035_TN_A_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/464_TN_D_T3T2_FQ.wav', 'path': 'resources/audio/TN/464_TN_D_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/161_TN_B_T2T1_WS.wav', 'path': 'resources/audio/TN/161_TN_B_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/103_TN_A_T4T1_MQ.wav', 'path': 'resources/audio/TN/103_TN_A_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/215_TN_B_T3T3_MQ.wav', 'path': 'resources/audio/TN/215_TN_B_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/283_TN_C_T1T4_MS.wav', 'path': 'resources/audio/TN/283_TN_C_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/128_TN_A_T4T4_FQ.wav', 'path': 'resources/audio/TN/128_TN_A_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/453_TN_D_T3T1_WQ.wav', 'path': 'resources/audio/TN/453_TN_D_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/238_TN_B_T4T2_IQ.wav', 'path': 'resources/audio/TN/238_TN_B_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/402_TN_D_T1T3_IS.wav', 'path': 'resources/audio/TN/402_TN_D_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/176_TN_B_T2T2_FQ.wav', 'path': 'resources/audio/TN/176_TN_B_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/465_TN_D_T3T3_WS.wav', 'path': 'resources/audio/TN/465_TN_D_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/312_TN_C_T2T3_FQ.wav', 'path': 'resources/audio/TN/312_TN_C_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/375_TN_C_T4T3_MQ.wav', 'path': 'resources/audio/TN/375_TN_C_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/088_TN_A_T3T3_FQ.wav', 'path': 'resources/audio/TN/088_TN_A_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/496_TN_D_T4T2_FQ.wav', 'path': 'resources/audio/TN/496_TN_D_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/313_TN_C_T2T4_WS.wav', 'path': 'resources/audio/TN/313_TN_C_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/004_TN_A_T1T1_FS.wav', 'path': 'resources/audio/TN/004_TN_A_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/293_TN_C_T2T1_WQ.wav', 'path': 'resources/audio/TN/293_TN_C_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/249_TN_B_T4T4_WS.wav', 'path': 'resources/audio/TN/249_TN_B_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/090_TN_A_T3T4_IS.wav', 'path': 'resources/audio/TN/090_TN_A_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/141_TN_B_T1T2_WQ.wav', 'path': 'resources/audio/TN/141_TN_B_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/336_TN_C_T3T2_FQ.wav', 'path': 'resources/audio/TN/336_TN_C_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/484_TN_D_T4T1_FS.wav', 'path': 'resources/audio/TN/484_TN_D_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/065_TN_A_T3T1_WS.wav', 'path': 'resources/audio/TN/065_TN_A_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/448_TN_D_T2T4_FQ.wav', 'path': 'resources/audio/TN/448_TN_D_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/152_TN_B_T1T3_FQ.wav', 'path': 'resources/audio/TN/152_TN_B_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/509_TN_D_T4T4_WQ.wav', 'path': 'resources/audio/TN/509_TN_D_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/010_TN_A_T1T2_IS.wav', 'path': 'resources/audio/TN/010_TN_A_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/476_TN_D_T3T4_FS.wav', 'path': 'resources/audio/TN/476_TN_D_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/101_TN_A_T4T1_WQ.wav', 'path': 'resources/audio/TN/101_TN_A_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/340_TN_C_T3T3_FS.wav', 'path': 'resources/audio/TN/340_TN_C_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/414_TN_D_T1T4_IQ.wav', 'path': 'resources/audio/TN/414_TN_D_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/040_TN_A_T2T1_FQ.wav', 'path': 'resources/audio/TN/040_TN_A_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/232_TN_B_T4T1_FQ.wav', 'path': 'resources/audio/TN/232_TN_B_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/307_TN_C_T2T3_MS.wav', 'path': 'resources/audio/TN/307_TN_C_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/466_TN_D_T3T3_IS.wav', 'path': 'resources/audio/TN/466_TN_D_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/236_TN_B_T4T2_FS.wav', 'path': 'resources/audio/TN/236_TN_B_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/327_TN_C_T3T1_MQ.wav', 'path': 'resources/audio/TN/327_TN_C_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/246_TN_B_T4T3_IQ.wav', 'path': 'resources/audio/TN/246_TN_B_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/459_TN_D_T3T2_MS.wav', 'path': 'resources/audio/TN/459_TN_D_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/130_TN_B_T1T1_IS.wav', 'path': 'resources/audio/TN/130_TN_B_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/434_TN_D_T2T3_IS.wav', 'path': 'resources/audio/TN/434_TN_D_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/021_TN_A_T1T3_WQ.wav', 'path': 'resources/audio/TN/021_TN_A_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/378_TN_C_T4T4_IS.wav', 'path': 'resources/audio/TN/378_TN_C_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/054_TN_A_T2T3_IQ.wav', 'path': 'resources/audio/TN/054_TN_A_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/259_TN_C_T1T1_MS.wav', 'path': 'resources/audio/TN/259_TN_C_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/213_TN_B_T3T3_WQ.wav', 'path': 'resources/audio/TN/213_TN_B_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/362_TN_C_T4T2_IS.wav', 'path': 'resources/audio/TN/362_TN_C_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/027_TN_A_T1T4_MS.wav', 'path': 'resources/audio/TN/027_TN_A_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/455_TN_D_T3T1_MQ.wav', 'path': 'resources/audio/TN/455_TN_D_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/358_TN_C_T4T1_IQ.wav', 'path': 'resources/audio/TN/358_TN_C_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/171_TN_B_T2T2_MS.wav', 'path': 'resources/audio/TN/171_TN_B_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/401_TN_D_T1T3_WS.wav', 'path': 'resources/audio/TN/401_TN_D_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/078_TN_A_T3T2_IQ.wav', 'path': 'resources/audio/TN/078_TN_A_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/162_TN_B_T2T1_IS.wav', 'path': 'resources/audio/TN/162_TN_B_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/385_TN_D_T1T1_WS.wav', 'path': 'resources/audio/TN/385_TN_D_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/113_TN_A_T4T3_WS.wav', 'path': 'resources/audio/TN/113_TN_A_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/429_TN_D_T2T2_WQ.wav', 'path': 'resources/audio/TN/429_TN_D_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/270_TN_C_T1T2_IQ.wav', 'path': 'resources/audio/TN/270_TN_C_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/183_TN_B_T2T3_MQ.wav', 'path': 'resources/audio/TN/183_TN_B_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/276_TN_C_T1T3_FS.wav', 'path': 'resources/audio/TN/276_TN_C_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/063_TN_A_T2T4_MQ.wav', 'path': 'resources/audio/TN/063_TN_A_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/222_TN_B_T3T4_IQ.wav', 'path': 'resources/audio/TN/222_TN_B_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/111_TN_A_T4T2_MQ.wav', 'path': 'resources/audio/TN/111_TN_A_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/195_TN_B_T3T1_MS.wav', 'path': 'resources/audio/TN/195_TN_B_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/044_TN_A_T2T2_FS.wav', 'path': 'resources/audio/TN/044_TN_A_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/288_TN_C_T1T4_FQ.wav', 'path': 'resources/audio/TN/288_TN_C_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/422_TN_D_T2T1_IQ.wav', 'path': 'resources/audio/TN/422_TN_D_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/201_TN_B_T3T2_WS.wav', 'path': 'resources/audio/TN/201_TN_B_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/123_TN_A_T4T4_MS.wav', 'path': 'resources/audio/TN/123_TN_A_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/399_TN_D_T1T2_MQ.wav', 'path': 'resources/audio/TN/399_TN_D_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/349_TN_C_T3T4_WQ.wav', 'path': 'resources/audio/TN/349_TN_C_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/188_TN_B_T2T4_FS.wav', 'path': 'resources/audio/TN/188_TN_B_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/499_TN_D_T4T3_MS.wav', 'path': 'resources/audio/TN/499_TN_D_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/297_TN_C_T2T2_WS.wav', 'path': 'resources/audio/TN/297_TN_C_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/159_TN_B_T1T4_MQ.wav', 'path': 'resources/audio/TN/159_TN_B_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/379_TN_C_T4T4_MS.wav', 'path': 'resources/audio/TN/379_TN_C_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/011_TN_A_T1T2_MS.wav', 'path': 'resources/audio/TN/011_TN_A_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/430_TN_D_T2T2_IQ.wav', 'path': 'resources/audio/TN/430_TN_D_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/102_TN_A_T4T1_IQ.wav', 'path': 'resources/audio/TN/102_TN_A_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/294_TN_C_T2T1_IQ.wav', 'path': 'resources/audio/TN/294_TN_C_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/473_TN_D_T3T4_WS.wav', 'path': 'resources/audio/TN/473_TN_D_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/131_TN_B_T1T1_MS.wav', 'path': 'resources/audio/TN/131_TN_B_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/337_TN_C_T3T3_WS.wav', 'path': 'resources/audio/TN/337_TN_C_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/392_TN_D_T1T1_FQ.wav', 'path': 'resources/audio/TN/392_TN_D_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/185_TN_B_T2T4_WS.wav', 'path': 'resources/audio/TN/185_TN_B_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/463_TN_D_T3T2_MQ.wav', 'path': 'resources/audio/TN/463_TN_D_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/163_TN_B_T2T1_MS.wav', 'path': 'resources/audio/TN/163_TN_B_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/072_TN_A_T3T1_FQ.wav', 'path': 'resources/audio/TN/072_TN_A_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/320_TN_C_T2T4_FQ.wav', 'path': 'resources/audio/TN/320_TN_C_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/031_TN_A_T1T4_MQ.wav', 'path': 'resources/audio/TN/031_TN_A_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/372_TN_C_T4T3_FS.wav', 'path': 'resources/audio/TN/372_TN_C_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/208_TN_B_T3T2_FQ.wav', 'path': 'resources/audio/TN/208_TN_B_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/445_TN_D_T2T4_WQ.wav', 'path': 'resources/audio/TN/445_TN_D_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/233_TN_B_T4T2_WS.wav', 'path': 'resources/audio/TN/233_TN_B_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/091_TN_A_T3T4_MS.wav', 'path': 'resources/audio/TN/091_TN_A_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/418_TN_D_T2T1_IS.wav', 'path': 'resources/audio/TN/418_TN_D_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/263_TN_C_T1T1_MQ.wav', 'path': 'resources/audio/TN/263_TN_C_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/435_TN_D_T2T3_MS.wav', 'path': 'resources/audio/TN/435_TN_D_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/229_TN_B_T4T1_WQ.wav', 'path': 'resources/audio/TN/229_TN_B_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/085_TN_A_T3T3_WQ.wav', 'path': 'resources/audio/TN/085_TN_A_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/285_TN_C_T1T4_WQ.wav', 'path': 'resources/audio/TN/285_TN_C_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/060_TN_A_T2T4_FS.wav', 'path': 'resources/audio/TN/060_TN_A_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/503_TN_D_T4T3_MQ.wav', 'path': 'resources/audio/TN/503_TN_D_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/041_TN_A_T2T2_WS.wav', 'path': 'resources/audio/TN/041_TN_A_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/510_TN_D_T4T4_IQ.wav', 'path': 'resources/audio/TN/510_TN_D_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/218_TN_B_T3T4_IS.wav', 'path': 'resources/audio/TN/218_TN_B_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/481_TN_D_T4T1_WS.wav', 'path': 'resources/audio/TN/481_TN_D_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/022_TN_A_T1T3_IQ.wav', 'path': 'resources/audio/TN/022_TN_A_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/363_TN_C_T4T2_MS.wav', 'path': 'resources/audio/TN/363_TN_C_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/199_TN_B_T3T1_MQ.wav', 'path': 'resources/audio/TN/199_TN_B_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/354_TN_C_T4T1_IS.wav', 'path': 'resources/audio/TN/354_TN_C_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/074_TN_A_T3T2_IS.wav', 'path': 'resources/audio/TN/074_TN_A_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/256_TN_B_T4T4_FQ.wav', 'path': 'resources/audio/TN/256_TN_B_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/001_TN_A_T1T1_WS.wav', 'path': 'resources/audio/TN/001_TN_A_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/214_TN_B_T3T3_IQ.wav', 'path': 'resources/audio/TN/214_TN_B_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/396_TN_D_T1T2_FS.wav', 'path': 'resources/audio/TN/396_TN_D_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/050_TN_A_T2T3_IS.wav', 'path': 'resources/audio/TN/050_TN_A_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/408_TN_D_T1T3_FQ.wav', 'path': 'resources/audio/TN/408_TN_D_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/304_TN_C_T2T2_FQ.wav', 'path': 'resources/audio/TN/304_TN_C_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/142_TN_B_T1T2_IQ.wav', 'path': 'resources/audio/TN/142_TN_B_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/324_TN_C_T3T1_FS.wav', 'path': 'resources/audio/TN/324_TN_C_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/175_TN_B_T2T2_MQ.wav', 'path': 'resources/audio/TN/175_TN_B_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/108_TN_A_T4T2_FS.wav', 'path': 'resources/audio/TN/108_TN_A_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/350_TN_C_T3T4_IQ.wav', 'path': 'resources/audio/TN/350_TN_C_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/037_TN_A_T2T1_WQ.wav', 'path': 'resources/audio/TN/037_TN_A_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/266_TN_C_T1T2_IS.wav', 'path': 'resources/audio/TN/266_TN_C_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/493_TN_D_T4T2_WQ.wav', 'path': 'resources/audio/TN/493_TN_D_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/149_TN_B_T1T3_WQ.wav', 'path': 'resources/audio/TN/149_TN_B_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/120_TN_A_T4T3_FQ.wav', 'path': 'resources/audio/TN/120_TN_A_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/156_TN_B_T1T4_FS.wav', 'path': 'resources/audio/TN/156_TN_B_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/467_TN_D_T3T3_MS.wav', 'path': 'resources/audio/TN/467_TN_D_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/311_TN_C_T2T3_MQ.wav', 'path': 'resources/audio/TN/311_TN_C_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/410_TN_D_T1T4_IS.wav', 'path': 'resources/audio/TN/410_TN_D_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/180_TN_B_T2T3_FS.wav', 'path': 'resources/audio/TN/180_TN_B_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/333_TN_C_T3T2_WQ.wav', 'path': 'resources/audio/TN/333_TN_C_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/127_TN_A_T4T4_MQ.wav', 'path': 'resources/audio/TN/127_TN_A_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/273_TN_C_T1T3_WS.wav', 'path': 'resources/audio/TN/273_TN_C_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/452_TN_D_T3T1_FS.wav', 'path': 'resources/audio/TN/452_TN_D_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/242_TN_B_T4T3_IS.wav', 'path': 'resources/audio/TN/242_TN_B_T4T3_IS.wav'},
    {'name': 'resources/list3.csv', 'path': 'resources/list3.csv'},
    {'name': 'resources/audio/TN/347_TN_C_T3T4_MS.wav', 'path': 'resources/audio/TN/347_TN_C_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/047_TN_A_T2T2_MQ.wav', 'path': 'resources/audio/TN/047_TN_A_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/201_TN_B_T3T2_WS.wav', 'path': 'resources/audio/TN/201_TN_B_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/388_TN_D_T1T1_FS.wav', 'path': 'resources/audio/TN/388_TN_D_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/364_TN_C_T4T2_FS.wav', 'path': 'resources/audio/TN/364_TN_C_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/199_TN_B_T3T1_MQ.wav', 'path': 'resources/audio/TN/199_TN_B_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/063_TN_A_T2T4_MQ.wav', 'path': 'resources/audio/TN/063_TN_A_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/464_TN_D_T3T2_FQ.wav', 'path': 'resources/audio/TN/464_TN_D_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/145_TN_B_T1T3_WS.wav', 'path': 'resources/audio/TN/145_TN_B_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/425_TN_D_T2T2_WS.wav', 'path': 'resources/audio/TN/425_TN_D_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/084_TN_A_T3T3_FS.wav', 'path': 'resources/audio/TN/084_TN_A_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/157_TN_B_T1T4_WQ.wav', 'path': 'resources/audio/TN/157_TN_B_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/499_TN_D_T4T3_MS.wav', 'path': 'resources/audio/TN/499_TN_D_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/032_TN_A_T1T4_FQ.wav', 'path': 'resources/audio/TN/032_TN_A_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/454_TN_D_T3T1_IQ.wav', 'path': 'resources/audio/TN/454_TN_D_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/374_TN_C_T4T3_IQ.wav', 'path': 'resources/audio/TN/374_TN_C_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/443_TN_D_T2T4_MS.wav', 'path': 'resources/audio/TN/443_TN_D_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/357_TN_C_T4T1_WQ.wav', 'path': 'resources/audio/TN/357_TN_C_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/002_TN_A_T1T1_IS.wav', 'path': 'resources/audio/TN/002_TN_A_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/440_TN_D_T2T3_FQ.wav', 'path': 'resources/audio/TN/440_TN_D_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/250_TN_B_T4T4_IS.wav', 'path': 'resources/audio/TN/250_TN_B_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/293_TN_C_T2T1_WQ.wav', 'path': 'resources/audio/TN/293_TN_C_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/481_TN_D_T4T1_WS.wav', 'path': 'resources/audio/TN/481_TN_D_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/011_TN_A_T1T2_MS.wav', 'path': 'resources/audio/TN/011_TN_A_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/239_TN_B_T4T2_MQ.wav', 'path': 'resources/audio/TN/239_TN_B_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/338_TN_C_T3T3_IS.wav', 'path': 'resources/audio/TN/338_TN_C_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/410_TN_D_T1T4_IS.wav', 'path': 'resources/audio/TN/410_TN_D_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/038_TN_A_T2T1_IQ.wav', 'path': 'resources/audio/TN/038_TN_A_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/288_TN_C_T1T4_FQ.wav', 'path': 'resources/audio/TN/288_TN_C_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/120_TN_A_T4T3_FQ.wav', 'path': 'resources/audio/TN/120_TN_A_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/298_TN_C_T2T2_IS.wav', 'path': 'resources/audio/TN/298_TN_C_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/107_TN_A_T4T2_MS.wav', 'path': 'resources/audio/TN/107_TN_A_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/213_TN_B_T3T3_WQ.wav', 'path': 'resources/audio/TN/213_TN_B_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/273_TN_C_T1T3_WS.wav', 'path': 'resources/audio/TN/273_TN_C_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/493_TN_D_T4T2_WQ.wav', 'path': 'resources/audio/TN/493_TN_D_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/140_TN_B_T1T2_FS.wav', 'path': 'resources/audio/TN/140_TN_B_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/476_TN_D_T3T4_FS.wav', 'path': 'resources/audio/TN/476_TN_D_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/053_TN_A_T2T3_WQ.wav', 'path': 'resources/audio/TN/053_TN_A_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/242_TN_B_T4T3_IS.wav', 'path': 'resources/audio/TN/242_TN_B_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/323_TN_C_T3T1_MS.wav', 'path': 'resources/audio/TN/323_TN_C_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/174_TN_B_T2T2_IQ.wav', 'path': 'resources/audio/TN/174_TN_B_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/100_TN_A_T4T1_FS.wav', 'path': 'resources/audio/TN/100_TN_A_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/168_TN_B_T2T1_FQ.wav', 'path': 'resources/audio/TN/168_TN_B_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/383_TN_C_T4T4_MQ.wav', 'path': 'resources/audio/TN/383_TN_C_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/065_TN_A_T3T1_WS.wav', 'path': 'resources/audio/TN/065_TN_A_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/270_TN_C_T1T2_IQ.wav', 'path': 'resources/audio/TN/270_TN_C_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/471_TN_D_T3T3_MQ.wav', 'path': 'resources/audio/TN/471_TN_D_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/313_TN_C_T2T4_WS.wav', 'path': 'resources/audio/TN/313_TN_C_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/397_TN_D_T1T2_WQ.wav', 'path': 'resources/audio/TN/397_TN_D_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/188_TN_B_T2T4_FS.wav', 'path': 'resources/audio/TN/188_TN_B_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/121_TN_A_T4T4_WS.wav', 'path': 'resources/audio/TN/121_TN_A_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/263_TN_C_T1T1_MQ.wav', 'path': 'resources/audio/TN/263_TN_C_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/232_TN_B_T4T1_FQ.wav', 'path': 'resources/audio/TN/232_TN_B_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/074_TN_A_T3T2_IS.wav', 'path': 'resources/audio/TN/074_TN_A_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/179_TN_B_T2T3_MS.wav', 'path': 'resources/audio/TN/179_TN_B_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/510_TN_D_T4T4_IQ.wav', 'path': 'resources/audio/TN/510_TN_D_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/131_TN_B_T1T1_MS.wav', 'path': 'resources/audio/TN/131_TN_B_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/336_TN_C_T3T2_FQ.wav', 'path': 'resources/audio/TN/336_TN_C_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/407_TN_D_T1T3_MQ.wav', 'path': 'resources/audio/TN/407_TN_D_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/222_TN_B_T3T4_IQ.wav', 'path': 'resources/audio/TN/222_TN_B_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/418_TN_D_T2T1_IS.wav', 'path': 'resources/audio/TN/418_TN_D_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/022_TN_A_T1T3_IQ.wav', 'path': 'resources/audio/TN/022_TN_A_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/308_TN_C_T2T3_FS.wav', 'path': 'resources/audio/TN/308_TN_C_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/093_TN_A_T3T4_WQ.wav', 'path': 'resources/audio/TN/093_TN_A_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/035_TN_A_T2T1_MS.wav', 'path': 'resources/audio/TN/035_TN_A_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/219_TN_B_T3T4_MS.wav', 'path': 'resources/audio/TN/219_TN_B_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/048_TN_A_T2T2_FQ.wav', 'path': 'resources/audio/TN/048_TN_A_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/398_TN_D_T1T2_IQ.wav', 'path': 'resources/audio/TN/398_TN_D_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/294_TN_C_T2T1_IQ.wav', 'path': 'resources/audio/TN/294_TN_C_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/146_TN_B_T1T3_IS.wav', 'path': 'resources/audio/TN/146_TN_B_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/461_TN_D_T3T2_WQ.wav', 'path': 'resources/audio/TN/461_TN_D_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/229_TN_B_T4T1_WQ.wav', 'path': 'resources/audio/TN/229_TN_B_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/472_TN_D_T3T3_FQ.wav', 'path': 'resources/audio/TN/472_TN_D_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/019_TN_A_T1T3_MS.wav', 'path': 'resources/audio/TN/019_TN_A_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/441_TN_D_T2T4_WS.wav', 'path': 'resources/audio/TN/441_TN_D_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/029_TN_A_T1T4_WQ.wav', 'path': 'resources/audio/TN/029_TN_A_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/340_TN_C_T3T3_FS.wav', 'path': 'resources/audio/TN/340_TN_C_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/391_TN_D_T1T1_MQ.wav', 'path': 'resources/audio/TN/391_TN_D_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/384_TN_C_T4T4_FQ.wav', 'path': 'resources/audio/TN/384_TN_C_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/451_TN_D_T3T1_MS.wav', 'path': 'resources/audio/TN/451_TN_D_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/105_TN_A_T4T2_WS.wav', 'path': 'resources/audio/TN/105_TN_A_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/412_TN_D_T1T4_FS.wav', 'path': 'resources/audio/TN/412_TN_D_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/054_TN_A_T2T3_IQ.wav', 'path': 'resources/audio/TN/054_TN_A_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/479_TN_D_T3T4_MQ.wav', 'path': 'resources/audio/TN/479_TN_D_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/009_TN_A_T1T2_WS.wav', 'path': 'resources/audio/TN/009_TN_A_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/426_TN_D_T2T2_IS.wav', 'path': 'resources/audio/TN/426_TN_D_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/285_TN_C_T1T4_WQ.wav', 'path': 'resources/audio/TN/285_TN_C_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/122_TN_A_T4T4_IS.wav', 'path': 'resources/audio/TN/122_TN_A_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/267_TN_C_T1T2_MS.wav', 'path': 'resources/audio/TN/267_TN_C_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/240_TN_B_T4T2_FQ.wav', 'path': 'resources/audio/TN/240_TN_B_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/408_TN_D_T1T3_FQ.wav', 'path': 'resources/audio/TN/408_TN_D_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/314_TN_C_T2T4_IS.wav', 'path': 'resources/audio/TN/314_TN_C_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/087_TN_A_T3T3_MQ.wav', 'path': 'resources/audio/TN/087_TN_A_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/252_TN_B_T4T4_FS.wav', 'path': 'resources/audio/TN/252_TN_B_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/064_TN_A_T2T4_FQ.wav', 'path': 'resources/audio/TN/064_TN_A_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/274_TN_C_T1T3_IS.wav', 'path': 'resources/audio/TN/274_TN_C_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/076_TN_A_T3T2_FS.wav', 'path': 'resources/audio/TN/076_TN_A_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/482_TN_D_T4T1_IS.wav', 'path': 'resources/audio/TN/482_TN_D_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/158_TN_B_T1T4_IQ.wav', 'path': 'resources/audio/TN/158_TN_B_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/311_TN_C_T2T3_MQ.wav', 'path': 'resources/audio/TN/311_TN_C_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/202_TN_B_T3T2_IS.wav', 'path': 'resources/audio/TN/202_TN_B_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/371_TN_C_T4T3_MS.wav', 'path': 'resources/audio/TN/371_TN_C_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/214_TN_B_T3T3_IQ.wav', 'path': 'resources/audio/TN/214_TN_B_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/004_TN_A_T1T1_FS.wav', 'path': 'resources/audio/TN/004_TN_A_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/171_TN_B_T2T2_MS.wav', 'path': 'resources/audio/TN/171_TN_B_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/497_TN_D_T4T3_WS.wav', 'path': 'resources/audio/TN/497_TN_D_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/094_TN_A_T3T4_IQ.wav', 'path': 'resources/audio/TN/094_TN_A_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/129_TN_B_T1T1_WS.wav', 'path': 'resources/audio/TN/129_TN_B_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/321_TN_C_T3T1_WS.wav', 'path': 'resources/audio/TN/321_TN_C_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/494_TN_D_T4T2_IQ.wav', 'path': 'resources/audio/TN/494_TN_D_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/066_TN_A_T3T1_IS.wav', 'path': 'resources/audio/TN/066_TN_A_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/358_TN_C_T4T1_IQ.wav', 'path': 'resources/audio/TN/358_TN_C_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/143_TN_B_T1T2_MQ.wav', 'path': 'resources/audio/TN/143_TN_B_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/437_TN_D_T2T3_WQ.wav', 'path': 'resources/audio/TN/437_TN_D_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/244_TN_B_T4T3_FS.wav', 'path': 'resources/audio/TN/244_TN_B_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/333_TN_C_T3T2_WQ.wav', 'path': 'resources/audio/TN/333_TN_C_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/420_TN_D_T2T1_FS.wav', 'path': 'resources/audio/TN/420_TN_D_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/367_TN_C_T4T2_MQ.wav', 'path': 'resources/audio/TN/367_TN_C_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/191_TN_B_T2T4_MQ.wav', 'path': 'resources/audio/TN/191_TN_B_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/345_TN_C_T3T4_WS.wav', 'path': 'resources/audio/TN/345_TN_C_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/165_TN_B_T2T1_WQ.wav', 'path': 'resources/audio/TN/165_TN_B_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/264_TN_C_T1T1_FQ.wav', 'path': 'resources/audio/TN/264_TN_C_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/177_TN_B_T2T3_WS.wav', 'path': 'resources/audio/TN/177_TN_B_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/507_TN_D_T4T4_MS.wav', 'path': 'resources/audio/TN/507_TN_D_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/200_TN_B_T3T1_FQ.wav', 'path': 'resources/audio/TN/200_TN_B_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/103_TN_A_T4T1_MQ.wav', 'path': 'resources/audio/TN/103_TN_A_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/300_TN_C_T2T2_FS.wav', 'path': 'resources/audio/TN/300_TN_C_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/117_TN_A_T4T3_WQ.wav', 'path': 'resources/audio/TN/117_TN_A_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/052_TN_A_T2T3_FS.wav', 'path': 'resources/audio/TN/052_TN_A_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/223_TN_B_T3T4_MQ.wav', 'path': 'resources/audio/TN/223_TN_B_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/485_TN_D_T4T1_WQ.wav', 'path': 'resources/audio/TN/485_TN_D_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/307_TN_C_T2T3_MS.wav', 'path': 'resources/audio/TN/307_TN_C_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/233_TN_B_T4T2_WS.wav', 'path': 'resources/audio/TN/233_TN_B_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/414_TN_D_T1T4_IQ.wav', 'path': 'resources/audio/TN/414_TN_D_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/175_TN_B_T2T2_MQ.wav', 'path': 'resources/audio/TN/175_TN_B_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/257_TN_C_T1T1_WS.wav', 'path': 'resources/audio/TN/257_TN_C_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/254_TN_B_T4T4_IQ.wav', 'path': 'resources/audio/TN/254_TN_B_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/041_TN_A_T2T2_WS.wav', 'path': 'resources/audio/TN/041_TN_A_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/205_TN_B_T3T2_WQ.wav', 'path': 'resources/audio/TN/205_TN_B_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/356_TN_C_T4T1_FS.wav', 'path': 'resources/audio/TN/356_TN_C_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/139_TN_B_T1T2_MS.wav', 'path': 'resources/audio/TN/139_TN_B_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/458_TN_D_T3T2_IS.wav', 'path': 'resources/audio/TN/458_TN_D_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/317_TN_C_T2T4_WQ.wav', 'path': 'resources/audio/TN/317_TN_C_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/099_TN_A_T4T1_MS.wav', 'path': 'resources/audio/TN/099_TN_A_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/156_TN_B_T1T4_FS.wav', 'path': 'resources/audio/TN/156_TN_B_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/422_TN_D_T2T1_IQ.wav', 'path': 'resources/audio/TN/422_TN_D_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/226_TN_B_T4T1_IS.wav', 'path': 'resources/audio/TN/226_TN_B_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/465_TN_D_T3T3_WS.wav', 'path': 'resources/audio/TN/465_TN_D_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/377_TN_C_T4T4_WS.wav', 'path': 'resources/audio/TN/377_TN_C_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/039_TN_A_T2T1_MQ.wav', 'path': 'resources/audio/TN/039_TN_A_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/212_TN_B_T3T3_FS.wav', 'path': 'resources/audio/TN/212_TN_B_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/023_TN_A_T1T3_MQ.wav', 'path': 'resources/audio/TN/023_TN_A_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/492_TN_D_T4T2_FS.wav', 'path': 'resources/audio/TN/492_TN_D_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/092_TN_A_T3T4_FS.wav', 'path': 'resources/audio/TN/092_TN_A_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/136_TN_B_T1T1_FQ.wav', 'path': 'resources/audio/TN/136_TN_B_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/069_TN_A_T3T1_WQ.wav', 'path': 'resources/audio/TN/069_TN_A_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/401_TN_D_T1T3_WS.wav', 'path': 'resources/audio/TN/401_TN_D_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/352_TN_C_T3T4_FQ.wav', 'path': 'resources/audio/TN/352_TN_C_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/448_TN_D_T2T4_FQ.wav', 'path': 'resources/audio/TN/448_TN_D_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/078_TN_A_T3T2_IQ.wav', 'path': 'resources/audio/TN/078_TN_A_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/396_TN_D_T1T2_FS.wav', 'path': 'resources/audio/TN/396_TN_D_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/187_TN_B_T2T4_MS.wav', 'path': 'resources/audio/TN/187_TN_B_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/125_TN_A_T4T4_WQ.wav', 'path': 'resources/audio/TN/125_TN_A_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/434_TN_D_T2T3_IS.wav', 'path': 'resources/audio/TN/434_TN_D_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/330_TN_C_T3T2_IS.wav', 'path': 'resources/audio/TN/330_TN_C_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/149_TN_B_T1T3_WQ.wav', 'path': 'resources/audio/TN/149_TN_B_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/375_TN_C_T4T3_MQ.wav', 'path': 'resources/audio/TN/375_TN_C_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/475_TN_D_T3T4_MS.wav', 'path': 'resources/audio/TN/475_TN_D_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/292_TN_C_T2T1_FS.wav', 'path': 'resources/audio/TN/292_TN_C_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/006_TN_A_T1T1_IQ.wav', 'path': 'resources/audio/TN/006_TN_A_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/246_TN_B_T4T3_IQ.wav', 'path': 'resources/audio/TN/246_TN_B_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/057_TN_A_T2T4_WS.wav', 'path': 'resources/audio/TN/057_TN_A_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/271_TN_C_T1T2_MQ.wav', 'path': 'resources/audio/TN/271_TN_C_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/455_TN_D_T3T1_MQ.wav', 'path': 'resources/audio/TN/455_TN_D_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/114_TN_A_T4T3_IS.wav', 'path': 'resources/audio/TN/114_TN_A_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/429_TN_D_T2T2_WQ.wav', 'path': 'resources/audio/TN/429_TN_D_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/342_TN_C_T3T3_IQ.wav', 'path': 'resources/audio/TN/342_TN_C_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/184_TN_B_T2T3_FQ.wav', 'path': 'resources/audio/TN/184_TN_B_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/387_TN_D_T1T1_MS.wav', 'path': 'resources/audio/TN/387_TN_D_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/363_TN_C_T4T2_MS.wav', 'path': 'resources/audio/TN/363_TN_C_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/026_TN_A_T1T4_IS.wav', 'path': 'resources/audio/TN/026_TN_A_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/302_TN_C_T2T2_IQ.wav', 'path': 'resources/audio/TN/302_TN_C_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/193_TN_B_T3T1_WS.wav', 'path': 'resources/audio/TN/193_TN_B_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/016_TN_A_T1T2_FQ.wav', 'path': 'resources/audio/TN/016_TN_A_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/328_TN_C_T3T1_FQ.wav', 'path': 'resources/audio/TN/328_TN_C_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/511_TN_D_T4T4_MQ.wav', 'path': 'resources/audio/TN/511_TN_D_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/162_TN_B_T2T1_IS.wav', 'path': 'resources/audio/TN/162_TN_B_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/083_TN_A_T3T3_MS.wav', 'path': 'resources/audio/TN/083_TN_A_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/282_TN_C_T1T4_IS.wav', 'path': 'resources/audio/TN/282_TN_C_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/112_TN_A_T4T2_FQ.wav', 'path': 'resources/audio/TN/112_TN_A_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/277_TN_C_T1T3_WQ.wav', 'path': 'resources/audio/TN/277_TN_C_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/504_TN_D_T4T3_FQ.wav', 'path': 'resources/audio/TN/504_TN_D_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/435_TN_D_T2T3_MS.wav', 'path': 'resources/audio/TN/435_TN_D_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/071_TN_A_T3T1_MQ.wav', 'path': 'resources/audio/TN/071_TN_A_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/406_TN_D_T1T3_IQ.wav', 'path': 'resources/audio/TN/406_TN_D_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/080_TN_A_T3T2_FQ.wav', 'path': 'resources/audio/TN/080_TN_A_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/506_TN_D_T4T4_IS.wav', 'path': 'resources/audio/TN/506_TN_D_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/209_TN_B_T3T3_WS.wav', 'path': 'resources/audio/TN/209_TN_B_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/382_TN_C_T4T4_IQ.wav', 'path': 'resources/audio/TN/382_TN_C_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/189_TN_B_T2T4_WQ.wav', 'path': 'resources/audio/TN/189_TN_B_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/008_TN_A_T1T1_FQ.wav', 'path': 'resources/audio/TN/008_TN_A_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/324_TN_C_T3T1_FS.wav', 'path': 'resources/audio/TN/324_TN_C_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/489_TN_D_T4T2_WS.wav', 'path': 'resources/audio/TN/489_TN_D_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/344_TN_C_T3T3_FQ.wav', 'path': 'resources/audio/TN/344_TN_C_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/012_TN_A_T1T2_FS.wav', 'path': 'resources/audio/TN/012_TN_A_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/309_TN_C_T2T3_WQ.wav', 'path': 'resources/audio/TN/309_TN_C_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/459_TN_D_T3T2_MS.wav', 'path': 'resources/audio/TN/459_TN_D_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/127_TN_A_T4T4_MQ.wav', 'path': 'resources/audio/TN/127_TN_A_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/198_TN_B_T3T1_IQ.wav', 'path': 'resources/audio/TN/198_TN_B_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/283_TN_C_T1T4_MS.wav', 'path': 'resources/audio/TN/283_TN_C_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/046_TN_A_T2T2_IQ.wav', 'path': 'resources/audio/TN/046_TN_A_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/416_TN_D_T1T4_FQ.wav', 'path': 'resources/audio/TN/416_TN_D_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/353_TN_C_T4T1_WS.wav', 'path': 'resources/audio/TN/353_TN_C_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/444_TN_D_T2T4_FS.wav', 'path': 'resources/audio/TN/444_TN_D_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/238_TN_B_T4T2_IQ.wav', 'path': 'resources/audio/TN/238_TN_B_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/304_TN_C_T2T2_FQ.wav', 'path': 'resources/audio/TN/304_TN_C_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/115_TN_A_T4T3_MS.wav', 'path': 'resources/audio/TN/115_TN_A_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/141_TN_B_T1T2_WQ.wav', 'path': 'resources/audio/TN/141_TN_B_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/289_TN_C_T2T1_WS.wav', 'path': 'resources/audio/TN/289_TN_C_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/477_TN_D_T3T4_WQ.wav', 'path': 'resources/audio/TN/477_TN_D_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/034_TN_A_T2T1_IS.wav', 'path': 'resources/audio/TN/034_TN_A_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/365_TN_C_T4T2_WQ.wav', 'path': 'resources/audio/TN/365_TN_C_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/027_TN_A_T1T4_MS.wav', 'path': 'resources/audio/TN/027_TN_A_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/218_TN_B_T3T4_IS.wav', 'path': 'resources/audio/TN/218_TN_B_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/049_TN_A_T2T3_WS.wav', 'path': 'resources/audio/TN/049_TN_A_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/207_TN_B_T3T2_MQ.wav', 'path': 'resources/audio/TN/207_TN_B_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/393_TN_D_T1T2_WS.wav', 'path': 'resources/audio/TN/393_TN_D_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/180_TN_B_T2T3_FS.wav', 'path': 'resources/audio/TN/180_TN_B_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/279_TN_C_T1T3_MQ.wav', 'path': 'resources/audio/TN/279_TN_C_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/170_TN_B_T2T2_IS.wav', 'path': 'resources/audio/TN/170_TN_B_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/389_TN_D_T1T1_WQ.wav', 'path': 'resources/audio/TN/389_TN_D_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/089_TN_A_T3T4_WS.wav', 'path': 'resources/audio/TN/089_TN_A_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/248_TN_B_T4T3_FQ.wav', 'path': 'resources/audio/TN/248_TN_B_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/266_TN_C_T1T2_IS.wav', 'path': 'resources/audio/TN/266_TN_C_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/101_TN_A_T4T1_WQ.wav', 'path': 'resources/audio/TN/101_TN_A_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/151_TN_B_T1T3_MQ.wav', 'path': 'resources/audio/TN/151_TN_B_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/487_TN_D_T4T1_MQ.wav', 'path': 'resources/audio/TN/487_TN_D_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/163_TN_B_T2T1_MS.wav', 'path': 'resources/audio/TN/163_TN_B_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/108_TN_A_T4T2_FS.wav', 'path': 'resources/audio/TN/108_TN_A_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/262_TN_C_T1T1_IQ.wav', 'path': 'resources/audio/TN/262_TN_C_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/085_TN_A_T3T3_WQ.wav', 'path': 'resources/audio/TN/085_TN_A_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/227_TN_B_T4T1_MS.wav', 'path': 'resources/audio/TN/227_TN_B_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/062_TN_A_T2T4_IQ.wav', 'path': 'resources/audio/TN/062_TN_A_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/370_TN_C_T4T3_IS.wav', 'path': 'resources/audio/TN/370_TN_C_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/431_TN_D_T2T2_MQ.wav', 'path': 'resources/audio/TN/431_TN_D_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/348_TN_C_T3T4_FS.wav', 'path': 'resources/audio/TN/348_TN_C_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/153_TN_B_T1T4_WS.wav', 'path': 'resources/audio/TN/153_TN_B_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/470_TN_D_T3T3_IQ.wav', 'path': 'resources/audio/TN/470_TN_D_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/132_TN_B_T1T1_FS.wav', 'path': 'resources/audio/TN/132_TN_B_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/331_TN_C_T3T2_MS.wav', 'path': 'resources/audio/TN/331_TN_C_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/424_TN_D_T2T1_FQ.wav', 'path': 'resources/audio/TN/424_TN_D_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/256_TN_B_T4T4_FQ.wav', 'path': 'resources/audio/TN/256_TN_B_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/450_TN_D_T3T1_IS.wav', 'path': 'resources/audio/TN/450_TN_D_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/018_TN_A_T1T3_IS.wav', 'path': 'resources/audio/TN/018_TN_A_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/319_TN_C_T2T4_MQ.wav', 'path': 'resources/audio/TN/319_TN_C_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/500_TN_D_T4T3_FS.wav', 'path': 'resources/audio/TN/500_TN_D_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/411_TN_D_T1T4_MS.wav', 'path': 'resources/audio/TN/411_TN_D_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/332_TN_C_T3T2_FS.wav', 'path': 'resources/audio/TN/332_TN_C_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/436_TN_D_T2T3_FS.wav', 'path': 'resources/audio/TN/436_TN_D_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/224_TN_B_T3T4_FQ.wav', 'path': 'resources/audio/TN/224_TN_B_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/258_TN_C_T1T1_IS.wav', 'path': 'resources/audio/TN/258_TN_C_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/181_TN_B_T2T3_WQ.wav', 'path': 'resources/audio/TN/181_TN_B_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/081_TN_A_T3T3_WS.wav', 'path': 'resources/audio/TN/081_TN_A_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/385_TN_D_T1T1_WS.wav', 'path': 'resources/audio/TN/385_TN_D_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/075_TN_A_T3T2_MS.wav', 'path': 'resources/audio/TN/075_TN_A_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/430_TN_D_T2T2_IQ.wav', 'path': 'resources/audio/TN/430_TN_D_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/228_TN_B_T4T1_FS.wav', 'path': 'resources/audio/TN/228_TN_B_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/305_TN_C_T2T3_WS.wav', 'path': 'resources/audio/TN/305_TN_C_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/097_TN_A_T4T1_WS.wav', 'path': 'resources/audio/TN/097_TN_A_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/272_TN_C_T1T2_FQ.wav', 'path': 'resources/audio/TN/272_TN_C_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/070_TN_A_T3T1_IQ.wav', 'path': 'resources/audio/TN/070_TN_A_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/512_TN_D_T4T4_FQ.wav', 'path': 'resources/audio/TN/512_TN_D_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/284_TN_C_T1T4_FS.wav', 'path': 'resources/audio/TN/284_TN_C_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/206_TN_B_T3T2_IQ.wav', 'path': 'resources/audio/TN/206_TN_B_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/278_TN_C_T1T3_IQ.wav', 'path': 'resources/audio/TN/278_TN_C_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/495_TN_D_T4T2_MQ.wav', 'path': 'resources/audio/TN/495_TN_D_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/299_TN_C_T2T2_MS.wav', 'path': 'resources/audio/TN/299_TN_C_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/456_TN_D_T3T1_FQ.wav', 'path': 'resources/audio/TN/456_TN_D_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/164_TN_B_T2T1_FS.wav', 'path': 'resources/audio/TN/164_TN_B_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/116_TN_A_T4T3_FS.wav', 'path': 'resources/audio/TN/116_TN_A_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/137_TN_B_T1T2_WS.wav', 'path': 'resources/audio/TN/137_TN_B_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/501_TN_D_T4T3_WQ.wav', 'path': 'resources/audio/TN/501_TN_D_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/159_TN_B_T1T4_MQ.wav', 'path': 'resources/audio/TN/159_TN_B_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/473_TN_D_T3T4_WS.wav', 'path': 'resources/audio/TN/473_TN_D_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/003_TN_A_T1T1_MS.wav', 'path': 'resources/audio/TN/003_TN_A_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/486_TN_D_T4T1_IQ.wav', 'path': 'resources/audio/TN/486_TN_D_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/185_TN_B_T2T4_WS.wav', 'path': 'resources/audio/TN/185_TN_B_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/339_TN_C_T3T3_MS.wav', 'path': 'resources/audio/TN/339_TN_C_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/028_TN_A_T1T4_FS.wav', 'path': 'resources/audio/TN/028_TN_A_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/215_TN_B_T3T3_MQ.wav', 'path': 'resources/audio/TN/215_TN_B_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/399_TN_D_T1T2_MQ.wav', 'path': 'resources/audio/TN/399_TN_D_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/042_TN_A_T2T2_IS.wav', 'path': 'resources/audio/TN/042_TN_A_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/402_TN_D_T1T3_IS.wav', 'path': 'resources/audio/TN/402_TN_D_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/194_TN_B_T3T1_IS.wav', 'path': 'resources/audio/TN/194_TN_B_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/109_TN_A_T4T2_WQ.wav', 'path': 'resources/audio/TN/109_TN_A_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/295_TN_C_T2T1_MQ.wav', 'path': 'resources/audio/TN/295_TN_C_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/126_TN_A_T4T4_IQ.wav', 'path': 'resources/audio/TN/126_TN_A_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/460_TN_D_T3T2_FS.wav', 'path': 'resources/audio/TN/460_TN_D_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/376_TN_C_T4T3_FQ.wav', 'path': 'resources/audio/TN/376_TN_C_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/058_TN_A_T2T4_IS.wav', 'path': 'resources/audio/TN/058_TN_A_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/150_TN_B_T1T3_IQ.wav', 'path': 'resources/audio/TN/150_TN_B_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/325_TN_C_T3T1_WQ.wav', 'path': 'resources/audio/TN/325_TN_C_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/445_TN_D_T2T4_WQ.wav', 'path': 'resources/audio/TN/445_TN_D_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/361_TN_C_T4T2_WS.wav', 'path': 'resources/audio/TN/361_TN_C_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/176_TN_B_T2T2_FQ.wav', 'path': 'resources/audio/TN/176_TN_B_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/349_TN_C_T3T4_WQ.wav', 'path': 'resources/audio/TN/349_TN_C_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/055_TN_A_T2T3_MQ.wav', 'path': 'resources/audio/TN/055_TN_A_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/251_TN_B_T4T4_MS.wav', 'path': 'resources/audio/TN/251_TN_B_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/040_TN_A_T2T1_FQ.wav', 'path': 'resources/audio/TN/040_TN_A_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/234_TN_B_T4T2_IS.wav', 'path': 'resources/audio/TN/234_TN_B_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/419_TN_D_T2T1_MS.wav', 'path': 'resources/audio/TN/419_TN_D_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/133_TN_B_T1T1_WQ.wav', 'path': 'resources/audio/TN/133_TN_B_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/466_TN_D_T3T3_IS.wav', 'path': 'resources/audio/TN/466_TN_D_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/318_TN_C_T2T4_IQ.wav', 'path': 'resources/audio/TN/318_TN_C_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/095_TN_A_T3T4_MQ.wav', 'path': 'resources/audio/TN/095_TN_A_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/243_TN_B_T4T3_MS.wav', 'path': 'resources/audio/TN/243_TN_B_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/013_TN_A_T1T2_WQ.wav', 'path': 'resources/audio/TN/013_TN_A_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/359_TN_C_T4T1_MQ.wav', 'path': 'resources/audio/TN/359_TN_C_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/024_TN_A_T1T3_FQ.wav', 'path': 'resources/audio/TN/024_TN_A_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/378_TN_C_T4T4_IS.wav', 'path': 'resources/audio/TN/378_TN_C_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/275_TN_C_T1T3_MS.wav', 'path': 'resources/audio/TN/275_TN_C_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/110_TN_A_T4T2_IQ.wav', 'path': 'resources/audio/TN/110_TN_A_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/306_TN_C_T2T3_IS.wav', 'path': 'resources/audio/TN/306_TN_C_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/483_TN_D_T4T1_MS.wav', 'path': 'resources/audio/TN/483_TN_D_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/021_TN_A_T1T3_WQ.wav', 'path': 'resources/audio/TN/021_TN_A_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/315_TN_C_T2T4_MS.wav', 'path': 'resources/audio/TN/315_TN_C_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/160_TN_B_T1T4_FQ.wav', 'path': 'resources/audio/TN/160_TN_B_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/439_TN_D_T2T3_MQ.wav', 'path': 'resources/audio/TN/439_TN_D_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/287_TN_C_T1T4_MQ.wav', 'path': 'resources/audio/TN/287_TN_C_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/186_TN_B_T2T4_IS.wav', 'path': 'resources/audio/TN/186_TN_B_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/400_TN_D_T1T2_FQ.wav', 'path': 'resources/audio/TN/400_TN_D_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/350_TN_C_T3T4_IQ.wav', 'path': 'resources/audio/TN/350_TN_C_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/417_TN_D_T2T1_WS.wav', 'path': 'resources/audio/TN/417_TN_D_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/073_TN_A_T3T2_WS.wav', 'path': 'resources/audio/TN/073_TN_A_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/446_TN_D_T2T4_IQ.wav', 'path': 'resources/audio/TN/446_TN_D_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/098_TN_A_T4T1_IS.wav', 'path': 'resources/audio/TN/098_TN_A_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/404_TN_D_T1T3_FS.wav', 'path': 'resources/audio/TN/404_TN_D_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/096_TN_A_T3T4_FQ.wav', 'path': 'resources/audio/TN/096_TN_A_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/496_TN_D_T4T2_FQ.wav', 'path': 'resources/audio/TN/496_TN_D_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/221_TN_B_T3T4_WQ.wav', 'path': 'resources/audio/TN/221_TN_B_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/409_TN_D_T1T4_WS.wav', 'path': 'resources/audio/TN/409_TN_D_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/216_TN_B_T3T3_FQ.wav', 'path': 'resources/audio/TN/216_TN_B_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/037_TN_A_T2T1_WQ.wav', 'path': 'resources/audio/TN/037_TN_A_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/260_TN_C_T1T1_FS.wav', 'path': 'resources/audio/TN/260_TN_C_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/119_TN_A_T4T3_MQ.wav', 'path': 'resources/audio/TN/119_TN_A_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/167_TN_B_T2T1_MQ.wav', 'path': 'resources/audio/TN/167_TN_B_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/001_TN_A_T1T1_WS.wav', 'path': 'resources/audio/TN/001_TN_A_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/502_TN_D_T4T3_IQ.wav', 'path': 'resources/audio/TN/502_TN_D_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/060_TN_A_T2T4_FS.wav', 'path': 'resources/audio/TN/060_TN_A_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/380_TN_C_T4T4_FS.wav', 'path': 'resources/audio/TN/380_TN_C_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/082_TN_A_T3T3_IS.wav', 'path': 'resources/audio/TN/082_TN_A_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/231_TN_B_T4T1_MQ.wav', 'path': 'resources/audio/TN/231_TN_B_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/335_TN_C_T3T2_MQ.wav', 'path': 'resources/audio/TN/335_TN_C_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/386_TN_D_T1T1_IS.wav', 'path': 'resources/audio/TN/386_TN_D_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/182_TN_B_T2T3_IQ.wav', 'path': 'resources/audio/TN/182_TN_B_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/362_TN_C_T4T2_IS.wav', 'path': 'resources/audio/TN/362_TN_C_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/463_TN_D_T3T2_MQ.wav', 'path': 'resources/audio/TN/463_TN_D_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/373_TN_C_T4T3_WQ.wav', 'path': 'resources/audio/TN/373_TN_C_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/138_TN_B_T1T2_IS.wav', 'path': 'resources/audio/TN/138_TN_B_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/453_TN_D_T3T1_WQ.wav', 'path': 'resources/audio/TN/453_TN_D_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/236_TN_B_T4T2_FS.wav', 'path': 'resources/audio/TN/236_TN_B_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/031_TN_A_T1T4_MQ.wav', 'path': 'resources/audio/TN/031_TN_A_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/337_TN_C_T3T3_WS.wav', 'path': 'resources/audio/TN/337_TN_C_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/241_TN_B_T4T3_WS.wav', 'path': 'resources/audio/TN/241_TN_B_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/067_TN_A_T3T1_MS.wav', 'path': 'resources/audio/TN/067_TN_A_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/173_TN_B_T2T2_WQ.wav', 'path': 'resources/audio/TN/173_TN_B_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/360_TN_C_T4T1_FQ.wav', 'path': 'resources/audio/TN/360_TN_C_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/468_TN_D_T3T3_FS.wav', 'path': 'resources/audio/TN/468_TN_D_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/269_TN_C_T1T2_WQ.wav', 'path': 'resources/audio/TN/269_TN_C_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/509_TN_D_T4T4_WQ.wav', 'path': 'resources/audio/TN/509_TN_D_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/147_TN_B_T1T3_MS.wav', 'path': 'resources/audio/TN/147_TN_B_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/297_TN_C_T2T2_WS.wav', 'path': 'resources/audio/TN/297_TN_C_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/249_TN_B_T4T4_WS.wav', 'path': 'resources/audio/TN/249_TN_B_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/056_TN_A_T2T3_FQ.wav', 'path': 'resources/audio/TN/056_TN_A_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/203_TN_B_T3T2_MS.wav', 'path': 'resources/audio/TN/203_TN_B_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/296_TN_C_T2T1_FQ.wav', 'path': 'resources/audio/TN/296_TN_C_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/196_TN_B_T3T1_FS.wav', 'path': 'resources/audio/TN/196_TN_B_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/044_TN_A_T2T2_FS.wav', 'path': 'resources/audio/TN/044_TN_A_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/326_TN_C_T3T1_IQ.wav', 'path': 'resources/audio/TN/326_TN_C_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/123_TN_A_T4T4_MS.wav', 'path': 'resources/audio/TN/123_TN_A_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/134_TN_B_T1T1_IQ.wav', 'path': 'resources/audio/TN/134_TN_B_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/474_TN_D_T3T4_IS.wav', 'path': 'resources/audio/TN/474_TN_D_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/014_TN_A_T1T2_IQ.wav', 'path': 'resources/audio/TN/014_TN_A_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/427_TN_D_T2T2_MS.wav', 'path': 'resources/audio/TN/427_TN_D_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/086_TN_A_T3T3_IQ.wav', 'path': 'resources/audio/TN/086_TN_A_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/281_TN_C_T1T4_WS.wav', 'path': 'resources/audio/TN/281_TN_C_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/432_TN_D_T2T2_FQ.wav', 'path': 'resources/audio/TN/432_TN_D_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/220_TN_B_T3T4_FS.wav', 'path': 'resources/audio/TN/220_TN_B_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/128_TN_A_T4T4_FQ.wav', 'path': 'resources/audio/TN/128_TN_A_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/290_TN_C_T2T1_IS.wav', 'path': 'resources/audio/TN/290_TN_C_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/503_TN_D_T4T3_MQ.wav', 'path': 'resources/audio/TN/503_TN_D_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/142_TN_B_T1T2_IQ.wav', 'path': 'resources/audio/TN/142_TN_B_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/113_TN_A_T4T3_WS.wav', 'path': 'resources/audio/TN/113_TN_A_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/190_TN_B_T2T4_IQ.wav', 'path': 'resources/audio/TN/190_TN_B_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/394_TN_D_T1T2_IS.wav', 'path': 'resources/audio/TN/394_TN_D_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/225_TN_B_T4T1_WS.wav', 'path': 'resources/audio/TN/225_TN_B_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/390_TN_D_T1T1_IQ.wav', 'path': 'resources/audio/TN/390_TN_D_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/372_TN_C_T4T3_FS.wav', 'path': 'resources/audio/TN/372_TN_C_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/210_TN_B_T3T3_IS.wav', 'path': 'resources/audio/TN/210_TN_B_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/488_TN_D_T4T1_FQ.wav', 'path': 'resources/audio/TN/488_TN_D_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/310_TN_C_T2T3_IQ.wav', 'path': 'resources/audio/TN/310_TN_C_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/457_TN_D_T3T2_WS.wav', 'path': 'resources/audio/TN/457_TN_D_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/259_TN_C_T1T1_MS.wav', 'path': 'resources/audio/TN/259_TN_C_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/235_TN_B_T4T2_MS.wav', 'path': 'resources/audio/TN/235_TN_B_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/327_TN_C_T3T1_MQ.wav', 'path': 'resources/audio/TN/327_TN_C_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/508_TN_D_T4T4_FS.wav', 'path': 'resources/audio/TN/508_TN_D_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/005_TN_A_T1T1_WQ.wav', 'path': 'resources/audio/TN/005_TN_A_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/208_TN_B_T3T2_FQ.wav', 'path': 'resources/audio/TN/208_TN_B_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/447_TN_D_T2T4_MQ.wav', 'path': 'resources/audio/TN/447_TN_D_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/195_TN_B_T3T1_MS.wav', 'path': 'resources/audio/TN/195_TN_B_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/111_TN_A_T4T2_MQ.wav', 'path': 'resources/audio/TN/111_TN_A_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/341_TN_C_T3T3_WQ.wav', 'path': 'resources/audio/TN/341_TN_C_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/490_TN_D_T4T2_IS.wav', 'path': 'resources/audio/TN/490_TN_D_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/025_TN_A_T1T4_WS.wav', 'path': 'resources/audio/TN/025_TN_A_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/245_TN_B_T4T3_WQ.wav', 'path': 'resources/audio/TN/245_TN_B_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/077_TN_A_T3T2_WQ.wav', 'path': 'resources/audio/TN/077_TN_A_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/320_TN_C_T2T4_FQ.wav', 'path': 'resources/audio/TN/320_TN_C_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/090_TN_A_T3T4_IS.wav', 'path': 'resources/audio/TN/090_TN_A_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/268_TN_C_T1T2_FS.wav', 'path': 'resources/audio/TN/268_TN_C_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/433_TN_D_T2T3_WS.wav', 'path': 'resources/audio/TN/433_TN_D_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/351_TN_C_T3T4_MQ.wav', 'path': 'resources/audio/TN/351_TN_C_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/403_TN_D_T1T3_MS.wav', 'path': 'resources/audio/TN/403_TN_D_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/301_TN_C_T2T2_WQ.wav', 'path': 'resources/audio/TN/301_TN_C_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/253_TN_B_T4T4_WQ.wav', 'path': 'resources/audio/TN/253_TN_B_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/036_TN_A_T2T1_FS.wav', 'path': 'resources/audio/TN/036_TN_A_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/354_TN_C_T4T1_IS.wav', 'path': 'resources/audio/TN/354_TN_C_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/043_TN_A_T2T2_MS.wav', 'path': 'resources/audio/TN/043_TN_A_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/413_TN_D_T1T4_WQ.wav', 'path': 'resources/audio/TN/413_TN_D_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/172_TN_B_T2T2_FS.wav', 'path': 'resources/audio/TN/172_TN_B_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/452_TN_D_T3T1_FS.wav', 'path': 'resources/audio/TN/452_TN_D_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/183_TN_B_T2T3_MQ.wav', 'path': 'resources/audio/TN/183_TN_B_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/015_TN_A_T1T2_MQ.wav', 'path': 'resources/audio/TN/015_TN_A_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/467_TN_D_T3T3_MS.wav', 'path': 'resources/audio/TN/467_TN_D_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/280_TN_C_T1T3_FQ.wav', 'path': 'resources/audio/TN/280_TN_C_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/059_TN_A_T2T4_MS.wav', 'path': 'resources/audio/TN/059_TN_A_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/478_TN_D_T3T4_IQ.wav', 'path': 'resources/audio/TN/478_TN_D_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/020_TN_A_T1T3_FS.wav', 'path': 'resources/audio/TN/020_TN_A_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/421_TN_D_T2T1_WQ.wav', 'path': 'resources/audio/TN/421_TN_D_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/366_TN_C_T4T2_IQ.wav', 'path': 'resources/audio/TN/366_TN_C_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/050_TN_A_T2T3_IS.wav', 'path': 'resources/audio/TN/050_TN_A_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/135_TN_B_T1T1_MQ.wav', 'path': 'resources/audio/TN/135_TN_B_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/102_TN_A_T4T1_IQ.wav', 'path': 'resources/audio/TN/102_TN_A_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/152_TN_B_T1T3_FQ.wav', 'path': 'resources/audio/TN/152_TN_B_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/379_TN_C_T4T4_MS.wav', 'path': 'resources/audio/TN/379_TN_C_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/154_TN_B_T1T4_IS.wav', 'path': 'resources/audio/TN/154_TN_B_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/072_TN_A_T3T1_FQ.wav', 'path': 'resources/audio/TN/072_TN_A_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/161_TN_B_T2T1_WS.wav', 'path': 'resources/audio/TN/161_TN_B_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/329_TN_C_T3T2_WS.wav', 'path': 'resources/audio/TN/329_TN_C_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/369_TN_C_T4T3_WS.wav', 'path': 'resources/audio/TN/369_TN_C_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/130_TN_B_T1T1_IS.wav', 'path': 'resources/audio/TN/130_TN_B_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/469_TN_D_T3T3_WQ.wav', 'path': 'resources/audio/TN/469_TN_D_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/303_TN_C_T2T2_MQ.wav', 'path': 'resources/audio/TN/303_TN_C_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/124_TN_A_T4T4_FS.wav', 'path': 'resources/audio/TN/124_TN_A_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/291_TN_C_T2T1_MS.wav', 'path': 'resources/audio/TN/291_TN_C_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/204_TN_B_T3T2_FS.wav', 'path': 'resources/audio/TN/204_TN_B_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/286_TN_C_T1T4_IQ.wav', 'path': 'resources/audio/TN/286_TN_C_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/045_TN_A_T2T2_WQ.wav', 'path': 'resources/audio/TN/045_TN_A_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/255_TN_B_T4T4_MQ.wav', 'path': 'resources/audio/TN/255_TN_B_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/276_TN_C_T1T3_FS.wav', 'path': 'resources/audio/TN/276_TN_C_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/079_TN_A_T3T2_MQ.wav', 'path': 'resources/audio/TN/079_TN_A_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/498_TN_D_T4T3_IS.wav', 'path': 'resources/audio/TN/498_TN_D_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/322_TN_C_T3T1_IS.wav', 'path': 'resources/audio/TN/322_TN_C_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/061_TN_A_T2T4_WQ.wav', 'path': 'resources/audio/TN/061_TN_A_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/261_TN_C_T1T1_WQ.wav', 'path': 'resources/audio/TN/261_TN_C_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/088_TN_A_T3T3_FQ.wav', 'path': 'resources/audio/TN/088_TN_A_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/169_TN_B_T2T2_WS.wav', 'path': 'resources/audio/TN/169_TN_B_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/007_TN_A_T1T1_MQ.wav', 'path': 'resources/audio/TN/007_TN_A_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/316_TN_C_T2T4_FS.wav', 'path': 'resources/audio/TN/316_TN_C_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/480_TN_D_T3T4_FQ.wav', 'path': 'resources/audio/TN/480_TN_D_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/033_TN_A_T2T1_WS.wav', 'path': 'resources/audio/TN/033_TN_A_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/334_TN_C_T3T2_IQ.wav', 'path': 'resources/audio/TN/334_TN_C_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/155_TN_B_T1T4_MS.wav', 'path': 'resources/audio/TN/155_TN_B_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/438_TN_D_T2T3_IQ.wav', 'path': 'resources/audio/TN/438_TN_D_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/030_TN_A_T1T4_IQ.wav', 'path': 'resources/audio/TN/030_TN_A_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/178_TN_B_T2T3_IS.wav', 'path': 'resources/audio/TN/178_TN_B_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/368_TN_C_T4T2_FQ.wav', 'path': 'resources/audio/TN/368_TN_C_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/051_TN_A_T2T3_MS.wav', 'path': 'resources/audio/TN/051_TN_A_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/197_TN_B_T3T1_WQ.wav', 'path': 'resources/audio/TN/197_TN_B_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/505_TN_D_T4T4_WS.wav', 'path': 'resources/audio/TN/505_TN_D_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/343_TN_C_T3T3_MQ.wav', 'path': 'resources/audio/TN/343_TN_C_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/442_TN_D_T2T4_IS.wav', 'path': 'resources/audio/TN/442_TN_D_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/346_TN_C_T3T4_IS.wav', 'path': 'resources/audio/TN/346_TN_C_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/237_TN_B_T4T2_WQ.wav', 'path': 'resources/audio/TN/237_TN_B_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/312_TN_C_T2T3_FQ.wav', 'path': 'resources/audio/TN/312_TN_C_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/091_TN_A_T3T4_MS.wav', 'path': 'resources/audio/TN/091_TN_A_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/392_TN_D_T1T1_FQ.wav', 'path': 'resources/audio/TN/392_TN_D_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/118_TN_A_T4T3_IQ.wav', 'path': 'resources/audio/TN/118_TN_A_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/166_TN_B_T2T1_IQ.wav', 'path': 'resources/audio/TN/166_TN_B_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/395_TN_D_T1T2_MS.wav', 'path': 'resources/audio/TN/395_TN_D_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/247_TN_B_T4T3_MQ.wav', 'path': 'resources/audio/TN/247_TN_B_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/449_TN_D_T3T1_WS.wav', 'path': 'resources/audio/TN/449_TN_D_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/265_TN_C_T1T2_WS.wav', 'path': 'resources/audio/TN/265_TN_C_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/230_TN_B_T4T1_IQ.wav', 'path': 'resources/audio/TN/230_TN_B_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/010_TN_A_T1T2_IS.wav', 'path': 'resources/audio/TN/010_TN_A_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/491_TN_D_T4T2_MS.wav', 'path': 'resources/audio/TN/491_TN_D_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/068_TN_A_T3T1_FS.wav', 'path': 'resources/audio/TN/068_TN_A_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/192_TN_B_T2T4_FQ.wav', 'path': 'resources/audio/TN/192_TN_B_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/405_TN_D_T1T3_WQ.wav', 'path': 'resources/audio/TN/405_TN_D_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/106_TN_A_T4T2_IS.wav', 'path': 'resources/audio/TN/106_TN_A_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/144_TN_B_T1T2_FQ.wav', 'path': 'resources/audio/TN/144_TN_B_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/484_TN_D_T4T1_FS.wav', 'path': 'resources/audio/TN/484_TN_D_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/017_TN_A_T1T3_WS.wav', 'path': 'resources/audio/TN/017_TN_A_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/211_TN_B_T3T3_MS.wav', 'path': 'resources/audio/TN/211_TN_B_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/423_TN_D_T2T1_MQ.wav', 'path': 'resources/audio/TN/423_TN_D_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/381_TN_C_T4T4_WQ.wav', 'path': 'resources/audio/TN/381_TN_C_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/148_TN_B_T1T3_FS.wav', 'path': 'resources/audio/TN/148_TN_B_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/462_TN_D_T3T2_IQ.wav', 'path': 'resources/audio/TN/462_TN_D_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/355_TN_C_T4T1_MS.wav', 'path': 'resources/audio/TN/355_TN_C_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/428_TN_D_T2T2_FS.wav', 'path': 'resources/audio/TN/428_TN_D_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/104_TN_A_T4T1_FQ.wav', 'path': 'resources/audio/TN/104_TN_A_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/415_TN_D_T1T4_MQ.wav', 'path': 'resources/audio/TN/415_TN_D_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/217_TN_B_T3T4_WS.wav', 'path': 'resources/audio/TN/217_TN_B_T3T4_WS.wav'},
    {'name': 'resources/list4.csv', 'path': 'resources/list4.csv'},
    {'name': 'resources/audio/TN/100_TN_A_T4T1_FS.wav', 'path': 'resources/audio/TN/100_TN_A_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/432_TN_D_T2T2_FQ.wav', 'path': 'resources/audio/TN/432_TN_D_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/359_TN_C_T4T1_MQ.wav', 'path': 'resources/audio/TN/359_TN_C_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/198_TN_B_T3T1_IQ.wav', 'path': 'resources/audio/TN/198_TN_B_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/275_TN_C_T1T3_MS.wav', 'path': 'resources/audio/TN/275_TN_C_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/205_TN_B_T3T2_WQ.wav', 'path': 'resources/audio/TN/205_TN_B_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/031_TN_A_T1T4_MQ.wav', 'path': 'resources/audio/TN/031_TN_A_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/352_TN_C_T3T4_FQ.wav', 'path': 'resources/audio/TN/352_TN_C_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/163_TN_B_T2T1_MS.wav', 'path': 'resources/audio/TN/163_TN_B_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/453_TN_D_T3T1_WQ.wav', 'path': 'resources/audio/TN/453_TN_D_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/284_TN_C_T1T4_FS.wav', 'path': 'resources/audio/TN/284_TN_C_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/034_TN_A_T2T1_IS.wav', 'path': 'resources/audio/TN/034_TN_A_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/398_TN_D_T1T2_IQ.wav', 'path': 'resources/audio/TN/398_TN_D_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/081_TN_A_T3T3_WS.wav', 'path': 'resources/audio/TN/081_TN_A_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/137_TN_B_T1T2_WS.wav', 'path': 'resources/audio/TN/137_TN_B_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/096_TN_A_T3T4_FQ.wav', 'path': 'resources/audio/TN/096_TN_A_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/374_TN_C_T4T3_IQ.wav', 'path': 'resources/audio/TN/374_TN_C_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/020_TN_A_T1T3_FS.wav', 'path': 'resources/audio/TN/020_TN_A_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/463_TN_D_T3T2_MQ.wav', 'path': 'resources/audio/TN/463_TN_D_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/311_TN_C_T2T3_MQ.wav', 'path': 'resources/audio/TN/311_TN_C_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/505_TN_D_T4T4_WS.wav', 'path': 'resources/audio/TN/505_TN_D_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/317_TN_C_T2T4_WQ.wav', 'path': 'resources/audio/TN/317_TN_C_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/133_TN_B_T1T1_WQ.wav', 'path': 'resources/audio/TN/133_TN_B_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/062_TN_A_T2T4_IQ.wav', 'path': 'resources/audio/TN/062_TN_A_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/267_TN_C_T1T2_MS.wav', 'path': 'resources/audio/TN/267_TN_C_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/443_TN_D_T2T4_MS.wav', 'path': 'resources/audio/TN/443_TN_D_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/238_TN_B_T4T2_IQ.wav', 'path': 'resources/audio/TN/238_TN_B_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/042_TN_A_T2T2_IS.wav', 'path': 'resources/audio/TN/042_TN_A_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/250_TN_B_T4T4_IS.wav', 'path': 'resources/audio/TN/250_TN_B_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/067_TN_A_T3T1_MS.wav', 'path': 'resources/audio/TN/067_TN_A_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/414_TN_D_T1T4_IQ.wav', 'path': 'resources/audio/TN/414_TN_D_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/326_TN_C_T3T1_IQ.wav', 'path': 'resources/audio/TN/326_TN_C_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/405_TN_D_T1T3_WQ.wav', 'path': 'resources/audio/TN/405_TN_D_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/188_TN_B_T2T4_FS.wav', 'path': 'resources/audio/TN/188_TN_B_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/079_TN_A_T3T2_MQ.wav', 'path': 'resources/audio/TN/079_TN_A_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/301_TN_C_T2T2_WQ.wav', 'path': 'resources/audio/TN/301_TN_C_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/465_TN_D_T3T3_WS.wav', 'path': 'resources/audio/TN/465_TN_D_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/248_TN_B_T4T3_FQ.wav', 'path': 'resources/audio/TN/248_TN_B_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/474_TN_D_T3T4_IS.wav', 'path': 'resources/audio/TN/474_TN_D_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/232_TN_B_T4T1_FQ.wav', 'path': 'resources/audio/TN/232_TN_B_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/054_TN_A_T2T3_IQ.wav', 'path': 'resources/audio/TN/054_TN_A_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/377_TN_C_T4T4_WS.wav', 'path': 'resources/audio/TN/377_TN_C_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/016_TN_A_T1T2_FQ.wav', 'path': 'resources/audio/TN/016_TN_A_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/219_TN_B_T3T4_MS.wav', 'path': 'resources/audio/TN/219_TN_B_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/420_TN_D_T2T1_FS.wav', 'path': 'resources/audio/TN/420_TN_D_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/338_TN_C_T3T3_IS.wav', 'path': 'resources/audio/TN/338_TN_C_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/440_TN_D_T2T3_FQ.wav', 'path': 'resources/audio/TN/440_TN_D_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/107_TN_A_T4T2_MS.wav', 'path': 'resources/audio/TN/107_TN_A_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/332_TN_C_T3T2_FS.wav', 'path': 'resources/audio/TN/332_TN_C_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/159_TN_B_T1T4_MQ.wav', 'path': 'resources/audio/TN/159_TN_B_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/362_TN_C_T4T2_IS.wav', 'path': 'resources/audio/TN/362_TN_C_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/386_TN_D_T1T1_IS.wav', 'path': 'resources/audio/TN/386_TN_D_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/212_TN_B_T3T3_FS.wav', 'path': 'resources/audio/TN/212_TN_B_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/264_TN_C_T1T1_FQ.wav', 'path': 'resources/audio/TN/264_TN_C_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/125_TN_A_T4T4_WQ.wav', 'path': 'resources/audio/TN/125_TN_A_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/169_TN_B_T2T2_WS.wav', 'path': 'resources/audio/TN/169_TN_B_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/499_TN_D_T4T3_MS.wav', 'path': 'resources/audio/TN/499_TN_D_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/183_TN_B_T2T3_MQ.wav', 'path': 'resources/audio/TN/183_TN_B_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/487_TN_D_T4T1_MQ.wav', 'path': 'resources/audio/TN/487_TN_D_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/001_TN_A_T1T1_WS.wav', 'path': 'resources/audio/TN/001_TN_A_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/492_TN_D_T4T2_FS.wav', 'path': 'resources/audio/TN/492_TN_D_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/289_TN_C_T2T1_WS.wav', 'path': 'resources/audio/TN/289_TN_C_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/117_TN_A_T4T3_WQ.wav', 'path': 'resources/audio/TN/117_TN_A_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/146_TN_B_T1T3_IS.wav', 'path': 'resources/audio/TN/146_TN_B_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/484_TN_D_T4T1_FS.wav', 'path': 'resources/audio/TN/484_TN_D_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/176_TN_B_T2T2_FQ.wav', 'path': 'resources/audio/TN/176_TN_B_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/013_TN_A_T1T2_WQ.wav', 'path': 'resources/audio/TN/013_TN_A_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/209_TN_B_T3T3_WS.wav', 'path': 'resources/audio/TN/209_TN_B_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/429_TN_D_T2T2_WQ.wav', 'path': 'resources/audio/TN/429_TN_D_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/384_TN_C_T4T4_FQ.wav', 'path': 'resources/audio/TN/384_TN_C_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/199_TN_B_T3T1_MQ.wav', 'path': 'resources/audio/TN/199_TN_B_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/489_TN_D_T4T2_WS.wav', 'path': 'resources/audio/TN/489_TN_D_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/055_TN_A_T2T3_MQ.wav', 'path': 'resources/audio/TN/055_TN_A_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/229_TN_B_T4T1_WQ.wav', 'path': 'resources/audio/TN/229_TN_B_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/028_TN_A_T1T4_FS.wav', 'path': 'resources/audio/TN/028_TN_A_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/356_TN_C_T4T1_FS.wav', 'path': 'resources/audio/TN/356_TN_C_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/399_TN_D_T1T2_MQ.wav', 'path': 'resources/audio/TN/399_TN_D_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/251_TN_B_T4T4_MS.wav', 'path': 'resources/audio/TN/251_TN_B_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/402_TN_D_T1T3_IS.wav', 'path': 'resources/audio/TN/402_TN_D_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/296_TN_C_T2T1_FQ.wav', 'path': 'resources/audio/TN/296_TN_C_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/502_TN_D_T4T3_IQ.wav', 'path': 'resources/audio/TN/502_TN_D_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/281_TN_C_T1T4_WS.wav', 'path': 'resources/audio/TN/281_TN_C_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/450_TN_D_T3T1_IS.wav', 'path': 'resources/audio/TN/450_TN_D_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/261_TN_C_T1T1_WQ.wav', 'path': 'resources/audio/TN/261_TN_C_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/437_TN_D_T2T3_WQ.wav', 'path': 'resources/audio/TN/437_TN_D_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/156_TN_B_T1T4_FS.wav', 'path': 'resources/audio/TN/156_TN_B_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/446_TN_D_T2T4_IQ.wav', 'path': 'resources/audio/TN/446_TN_D_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/097_TN_A_T4T1_WS.wav', 'path': 'resources/audio/TN/097_TN_A_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/270_TN_C_T1T2_IQ.wav', 'path': 'resources/audio/TN/270_TN_C_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/222_TN_B_T3T4_IQ.wav', 'path': 'resources/audio/TN/222_TN_B_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/387_TN_D_T1T1_MS.wav', 'path': 'resources/audio/TN/387_TN_D_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/122_TN_A_T4T4_IS.wav', 'path': 'resources/audio/TN/122_TN_A_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/314_TN_C_T2T4_IS.wav', 'path': 'resources/audio/TN/314_TN_C_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/472_TN_D_T3T3_FQ.wav', 'path': 'resources/audio/TN/472_TN_D_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/308_TN_C_T2T3_FS.wav', 'path': 'resources/audio/TN/308_TN_C_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/144_TN_B_T1T2_FQ.wav', 'path': 'resources/audio/TN/144_TN_B_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/339_TN_C_T3T3_MS.wav', 'path': 'resources/audio/TN/339_TN_C_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/043_TN_A_T2T2_MS.wav', 'path': 'resources/audio/TN/043_TN_A_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/349_TN_C_T3T4_WQ.wav', 'path': 'resources/audio/TN/349_TN_C_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/147_TN_B_T1T3_MS.wav', 'path': 'resources/audio/TN/147_TN_B_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/035_TN_A_T2T1_MS.wav', 'path': 'resources/audio/TN/035_TN_A_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/329_TN_C_T3T2_WS.wav', 'path': 'resources/audio/TN/329_TN_C_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/239_TN_B_T4T2_MQ.wav', 'path': 'resources/audio/TN/239_TN_B_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/278_TN_C_T1T3_IQ.wav', 'path': 'resources/audio/TN/278_TN_C_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/475_TN_D_T3T4_MS.wav', 'path': 'resources/audio/TN/475_TN_D_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/185_TN_B_T2T4_WS.wav', 'path': 'resources/audio/TN/185_TN_B_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/008_TN_A_T1T1_FQ.wav', 'path': 'resources/audio/TN/008_TN_A_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/363_TN_C_T4T2_MS.wav', 'path': 'resources/audio/TN/363_TN_C_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/017_TN_A_T1T3_WS.wav', 'path': 'resources/audio/TN/017_TN_A_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/460_TN_D_T3T2_FS.wav', 'path': 'resources/audio/TN/460_TN_D_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/110_TN_A_T4T2_IQ.wav', 'path': 'resources/audio/TN/110_TN_A_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/327_TN_C_T3T1_MQ.wav', 'path': 'resources/audio/TN/327_TN_C_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/180_TN_B_T2T3_FS.wav', 'path': 'resources/audio/TN/180_TN_B_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/088_TN_A_T3T3_FQ.wav', 'path': 'resources/audio/TN/088_TN_A_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/298_TN_C_T2T2_IS.wav', 'path': 'resources/audio/TN/298_TN_C_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/512_TN_D_T4T4_FQ.wav', 'path': 'resources/audio/TN/512_TN_D_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/202_TN_B_T3T2_IS.wav', 'path': 'resources/audio/TN/202_TN_B_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/063_TN_A_T2T4_MQ.wav', 'path': 'resources/audio/TN/063_TN_A_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/375_TN_C_T4T3_MQ.wav', 'path': 'resources/audio/TN/375_TN_C_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/417_TN_D_T2T1_WS.wav', 'path': 'resources/audio/TN/417_TN_D_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/245_TN_B_T4T3_WQ.wav', 'path': 'resources/audio/TN/245_TN_B_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/070_TN_A_T3T1_IQ.wav', 'path': 'resources/audio/TN/070_TN_A_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/415_TN_D_T1T4_MQ.wav', 'path': 'resources/audio/TN/415_TN_D_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/076_TN_A_T3T2_FS.wav', 'path': 'resources/audio/TN/076_TN_A_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/166_TN_B_T2T1_IQ.wav', 'path': 'resources/audio/TN/166_TN_B_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/093_TN_A_T3T4_WQ.wav', 'path': 'resources/audio/TN/093_TN_A_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/130_TN_B_T1T1_IS.wav', 'path': 'resources/audio/TN/130_TN_B_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/114_TN_A_T4T3_IS.wav', 'path': 'resources/audio/TN/114_TN_A_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/410_TN_D_T1T4_IS.wav', 'path': 'resources/audio/TN/410_TN_D_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/048_TN_A_T2T2_FQ.wav', 'path': 'resources/audio/TN/048_TN_A_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/471_TN_D_T3T3_MQ.wav', 'path': 'resources/audio/TN/471_TN_D_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/307_TN_C_T2T3_MS.wav', 'path': 'resources/audio/TN/307_TN_C_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/234_TN_B_T4T2_IS.wav', 'path': 'resources/audio/TN/234_TN_B_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/087_TN_A_T3T3_MQ.wav', 'path': 'resources/audio/TN/087_TN_A_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/277_TN_C_T1T3_WQ.wav', 'path': 'resources/audio/TN/277_TN_C_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/102_TN_A_T4T1_IQ.wav', 'path': 'resources/audio/TN/102_TN_A_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/394_TN_D_T1T2_IS.wav', 'path': 'resources/audio/TN/394_TN_D_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/075_TN_A_T3T2_MS.wav', 'path': 'resources/audio/TN/075_TN_A_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/190_TN_B_T2T4_IQ.wav', 'path': 'resources/audio/TN/190_TN_B_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/370_TN_C_T4T3_IS.wav', 'path': 'resources/audio/TN/370_TN_C_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/143_TN_B_T1T2_MQ.wav', 'path': 'resources/audio/TN/143_TN_B_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/069_TN_A_T3T1_WQ.wav', 'path': 'resources/audio/TN/069_TN_A_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/494_TN_D_T4T2_IQ.wav', 'path': 'resources/audio/TN/494_TN_D_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/194_TN_B_T3T1_IS.wav', 'path': 'resources/audio/TN/194_TN_B_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/355_TN_C_T4T1_MS.wav', 'path': 'resources/audio/TN/355_TN_C_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/221_TN_B_T3T4_WQ.wav', 'path': 'resources/audio/TN/221_TN_B_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/027_TN_A_T1T4_MS.wav', 'path': 'resources/audio/TN/027_TN_A_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/436_TN_D_T2T3_FS.wav', 'path': 'resources/audio/TN/436_TN_D_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/201_TN_B_T3T2_WS.wav', 'path': 'resources/audio/TN/201_TN_B_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/422_TN_D_T2T1_IQ.wav', 'path': 'resources/audio/TN/422_TN_D_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/109_TN_A_T4T2_WQ.wav', 'path': 'resources/audio/TN/109_TN_A_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/334_TN_C_T3T2_IQ.wav', 'path': 'resources/audio/TN/334_TN_C_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/129_TN_B_T1T1_WS.wav', 'path': 'resources/audio/TN/129_TN_B_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/501_TN_D_T4T3_WQ.wav', 'path': 'resources/audio/TN/501_TN_D_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/295_TN_C_T2T1_MQ.wav', 'path': 'resources/audio/TN/295_TN_C_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/007_TN_A_T1T1_MQ.wav', 'path': 'resources/audio/TN/007_TN_A_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/179_TN_B_T2T3_MS.wav', 'path': 'resources/audio/TN/179_TN_B_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/260_TN_C_T1T1_FS.wav', 'path': 'resources/audio/TN/260_TN_C_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/511_TN_D_T4T4_MQ.wav', 'path': 'resources/audio/TN/511_TN_D_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/286_TN_C_T1T4_IQ.wav', 'path': 'resources/audio/TN/286_TN_C_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/449_TN_D_T3T1_WS.wav', 'path': 'resources/audio/TN/449_TN_D_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/058_TN_A_T2T4_IS.wav', 'path': 'resources/audio/TN/058_TN_A_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/368_TN_C_T4T2_FQ.wav', 'path': 'resources/audio/TN/368_TN_C_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/428_TN_D_T2T2_FS.wav', 'path': 'resources/audio/TN/428_TN_D_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/256_TN_B_T4T4_FQ.wav', 'path': 'resources/audio/TN/256_TN_B_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/269_TN_C_T1T2_WQ.wav', 'path': 'resources/audio/TN/269_TN_C_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/050_TN_A_T2T3_IS.wav', 'path': 'resources/audio/TN/050_TN_A_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/214_TN_B_T3T3_IQ.wav', 'path': 'resources/audio/TN/214_TN_B_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/445_TN_D_T2T4_WQ.wav', 'path': 'resources/audio/TN/445_TN_D_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/113_TN_A_T4T3_WS.wav', 'path': 'resources/audio/TN/113_TN_A_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/348_TN_C_T3T4_FS.wav', 'path': 'resources/audio/TN/348_TN_C_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/040_TN_A_T2T1_FQ.wav', 'path': 'resources/audio/TN/040_TN_A_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/322_TN_C_T3T1_IS.wav', 'path': 'resources/audio/TN/322_TN_C_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/022_TN_A_T1T3_IQ.wav', 'path': 'resources/audio/TN/022_TN_A_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/483_TN_D_T4T1_MS.wav', 'path': 'resources/audio/TN/483_TN_D_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/155_TN_B_T1T4_MS.wav', 'path': 'resources/audio/TN/155_TN_B_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/092_TN_A_T3T4_FS.wav', 'path': 'resources/audio/TN/092_TN_A_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/152_TN_B_T1T3_FQ.wav', 'path': 'resources/audio/TN/152_TN_B_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/121_TN_A_T4T4_WS.wav', 'path': 'resources/audio/TN/121_TN_A_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/401_TN_D_T1T3_WS.wav', 'path': 'resources/audio/TN/401_TN_D_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/383_TN_C_T4T4_MQ.wav', 'path': 'resources/audio/TN/383_TN_C_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/175_TN_B_T2T2_MQ.wav', 'path': 'resources/audio/TN/175_TN_B_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/480_TN_D_T3T4_FQ.wav', 'path': 'resources/audio/TN/480_TN_D_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/313_TN_C_T2T4_WS.wav', 'path': 'resources/audio/TN/313_TN_C_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/392_TN_D_T1T1_FQ.wav', 'path': 'resources/audio/TN/392_TN_D_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/244_TN_B_T4T3_FS.wav', 'path': 'resources/audio/TN/244_TN_B_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/297_TN_C_T2T2_WS.wav', 'path': 'resources/audio/TN/297_TN_C_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/228_TN_B_T4T1_FS.wav', 'path': 'resources/audio/TN/228_TN_B_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/344_TN_C_T3T3_FQ.wav', 'path': 'resources/audio/TN/344_TN_C_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/165_TN_B_T2T1_WQ.wav', 'path': 'resources/audio/TN/165_TN_B_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/012_TN_A_T1T2_FS.wav', 'path': 'resources/audio/TN/012_TN_A_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/459_TN_D_T3T2_MS.wav', 'path': 'resources/audio/TN/459_TN_D_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/207_TN_B_T3T2_MQ.wav', 'path': 'resources/audio/TN/207_TN_B_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/400_TN_D_T1T2_FQ.wav', 'path': 'resources/audio/TN/400_TN_D_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/230_TN_B_T4T1_IQ.wav', 'path': 'resources/audio/TN/230_TN_B_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/330_TN_C_T3T2_IS.wav', 'path': 'resources/audio/TN/330_TN_C_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/490_TN_D_T4T2_IS.wav', 'path': 'resources/audio/TN/490_TN_D_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/029_TN_A_T1T4_WQ.wav', 'path': 'resources/audio/TN/029_TN_A_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/217_TN_B_T3T4_WS.wav', 'path': 'resources/audio/TN/217_TN_B_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/376_TN_C_T4T3_FQ.wav', 'path': 'resources/audio/TN/376_TN_C_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/416_TN_D_T1T4_FQ.wav', 'path': 'resources/audio/TN/416_TN_D_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/036_TN_A_T2T1_FS.wav', 'path': 'resources/audio/TN/036_TN_A_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/485_TN_D_T4T1_WQ.wav', 'path': 'resources/audio/TN/485_TN_D_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/064_TN_A_T2T4_FQ.wav', 'path': 'resources/audio/TN/064_TN_A_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/282_TN_C_T1T4_IS.wav', 'path': 'resources/audio/TN/282_TN_C_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/438_TN_D_T2T3_IQ.wav', 'path': 'resources/audio/TN/438_TN_D_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/105_TN_A_T4T2_WS.wav', 'path': 'resources/audio/TN/105_TN_A_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/328_TN_C_T3T1_FQ.wav', 'path': 'resources/audio/TN/328_TN_C_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/098_TN_A_T4T1_IS.wav', 'path': 'resources/audio/TN/098_TN_A_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/350_TN_C_T3T4_IQ.wav', 'path': 'resources/audio/TN/350_TN_C_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/139_TN_B_T1T2_MS.wav', 'path': 'resources/audio/TN/139_TN_B_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/044_TN_A_T2T2_FS.wav', 'path': 'resources/audio/TN/044_TN_A_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/157_TN_B_T1T4_WQ.wav', 'path': 'resources/audio/TN/157_TN_B_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/364_TN_C_T4T2_FS.wav', 'path': 'resources/audio/TN/364_TN_C_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/418_TN_D_T2T1_IS.wav', 'path': 'resources/audio/TN/418_TN_D_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/077_TN_A_T3T2_WQ.wav', 'path': 'resources/audio/TN/077_TN_A_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/291_TN_C_T2T1_MS.wav', 'path': 'resources/audio/TN/291_TN_C_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/083_TN_A_T3T3_MS.wav', 'path': 'resources/audio/TN/083_TN_A_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/186_TN_B_T2T4_IS.wav', 'path': 'resources/audio/TN/186_TN_B_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/262_TN_C_T1T1_IQ.wav', 'path': 'resources/audio/TN/262_TN_C_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/161_TN_B_T2T1_WS.wav', 'path': 'resources/audio/TN/161_TN_B_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/467_TN_D_T3T3_MS.wav', 'path': 'resources/audio/TN/467_TN_D_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/265_TN_C_T1T2_WS.wav', 'path': 'resources/audio/TN/265_TN_C_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/056_TN_A_T2T3_FQ.wav', 'path': 'resources/audio/TN/056_TN_A_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/379_TN_C_T4T4_MS.wav', 'path': 'resources/audio/TN/379_TN_C_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/407_TN_D_T1T3_MQ.wav', 'path': 'resources/audio/TN/407_TN_D_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/340_TN_C_T3T3_FS.wav', 'path': 'resources/audio/TN/340_TN_C_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/441_TN_D_T2T4_WS.wav', 'path': 'resources/audio/TN/441_TN_D_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/148_TN_B_T1T3_FS.wav', 'path': 'resources/audio/TN/148_TN_B_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/430_TN_D_T2T2_IQ.wav', 'path': 'resources/audio/TN/430_TN_D_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/135_TN_B_T1T1_MQ.wav', 'path': 'resources/audio/TN/135_TN_B_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/127_TN_A_T4T4_MQ.wav', 'path': 'resources/audio/TN/127_TN_A_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/273_TN_C_T1T3_WS.wav', 'path': 'resources/audio/TN/273_TN_C_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/455_TN_D_T3T1_MQ.wav', 'path': 'resources/audio/TN/455_TN_D_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/014_TN_A_T1T2_IQ.wav', 'path': 'resources/audio/TN/014_TN_A_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/240_TN_B_T4T2_FQ.wav', 'path': 'resources/audio/TN/240_TN_B_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/065_TN_A_T3T1_WS.wav', 'path': 'resources/audio/TN/065_TN_A_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/319_TN_C_T2T4_MQ.wav', 'path': 'resources/audio/TN/319_TN_C_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/018_TN_A_T1T3_IS.wav', 'path': 'resources/audio/TN/018_TN_A_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/246_TN_B_T4T3_IQ.wav', 'path': 'resources/audio/TN/246_TN_B_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/388_TN_D_T1T1_FS.wav', 'path': 'resources/audio/TN/388_TN_D_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/119_TN_A_T4T3_MQ.wav', 'path': 'resources/audio/TN/119_TN_A_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/171_TN_B_T2T2_MS.wav', 'path': 'resources/audio/TN/171_TN_B_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/476_TN_D_T3T4_FS.wav', 'path': 'resources/audio/TN/476_TN_D_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/003_TN_A_T1T1_MS.wav', 'path': 'resources/audio/TN/003_TN_A_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/200_TN_B_T3T1_FQ.wav', 'path': 'resources/audio/TN/200_TN_B_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/309_TN_C_T2T3_WQ.wav', 'path': 'resources/audio/TN/309_TN_C_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/497_TN_D_T4T3_WS.wav', 'path': 'resources/audio/TN/497_TN_D_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/094_TN_A_T3T4_IQ.wav', 'path': 'resources/audio/TN/094_TN_A_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/252_TN_B_T4T4_FS.wav', 'path': 'resources/audio/TN/252_TN_B_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/461_TN_D_T3T2_WQ.wav', 'path': 'resources/audio/TN/461_TN_D_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/181_TN_B_T2T3_WQ.wav', 'path': 'resources/audio/TN/181_TN_B_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/357_TN_C_T4T1_WQ.wav', 'path': 'resources/audio/TN/357_TN_C_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/210_TN_B_T3T3_IS.wav', 'path': 'resources/audio/TN/210_TN_B_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/303_TN_C_T2T2_MQ.wav', 'path': 'resources/audio/TN/303_TN_C_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/507_TN_D_T4T4_MS.wav', 'path': 'resources/audio/TN/507_TN_D_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/406_TN_D_T1T3_IQ.wav', 'path': 'resources/audio/TN/406_TN_D_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/184_TN_B_T2T3_FQ.wav', 'path': 'resources/audio/TN/184_TN_B_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/333_TN_C_T3T2_WQ.wav', 'path': 'resources/audio/TN/333_TN_C_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/233_TN_B_T4T2_WS.wav', 'path': 'resources/audio/TN/233_TN_B_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/285_TN_C_T1T4_WQ.wav', 'path': 'resources/audio/TN/285_TN_C_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/170_TN_B_T2T2_IS.wav', 'path': 'resources/audio/TN/170_TN_B_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/464_TN_D_T3T2_FQ.wav', 'path': 'resources/audio/TN/464_TN_D_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/134_TN_B_T1T1_IQ.wav', 'path': 'resources/audio/TN/134_TN_B_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/080_TN_A_T3T2_FQ.wav', 'path': 'resources/audio/TN/080_TN_A_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/435_TN_D_T2T3_MS.wav', 'path': 'resources/audio/TN/435_TN_D_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/091_TN_A_T3T4_MS.wav', 'path': 'resources/audio/TN/091_TN_A_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/160_TN_B_T1T4_FQ.wav', 'path': 'resources/audio/TN/160_TN_B_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/369_TN_C_T4T3_WS.wav', 'path': 'resources/audio/TN/369_TN_C_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/138_TN_B_T1T2_IS.wav', 'path': 'resources/audio/TN/138_TN_B_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/126_TN_A_T4T4_IQ.wav', 'path': 'resources/audio/TN/126_TN_A_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/302_TN_C_T2T2_IQ.wav', 'path': 'resources/audio/TN/302_TN_C_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/213_TN_B_T3T3_WQ.wav', 'path': 'resources/audio/TN/213_TN_B_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/378_TN_C_T4T4_IS.wav', 'path': 'resources/audio/TN/378_TN_C_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/068_TN_A_T3T1_FS.wav', 'path': 'resources/audio/TN/068_TN_A_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/268_TN_C_T1T2_FS.wav', 'path': 'resources/audio/TN/268_TN_C_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/488_TN_D_T4T1_FQ.wav', 'path': 'resources/audio/TN/488_TN_D_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/057_TN_A_T2T4_WS.wav', 'path': 'resources/audio/TN/057_TN_A_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/151_TN_B_T1T3_MQ.wav', 'path': 'resources/audio/TN/151_TN_B_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/321_TN_C_T3T1_WS.wav', 'path': 'resources/audio/TN/321_TN_C_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/189_TN_B_T2T4_WQ.wav', 'path': 'resources/audio/TN/189_TN_B_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/002_TN_A_T1T1_IS.wav', 'path': 'resources/audio/TN/002_TN_A_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/164_TN_B_T2T1_FS.wav', 'path': 'resources/audio/TN/164_TN_B_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/493_TN_D_T4T2_WQ.wav', 'path': 'resources/audio/TN/493_TN_D_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/312_TN_C_T2T3_FQ.wav', 'path': 'resources/audio/TN/312_TN_C_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/193_TN_B_T3T1_WS.wav', 'path': 'resources/audio/TN/193_TN_B_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/032_TN_A_T1T4_FQ.wav', 'path': 'resources/audio/TN/032_TN_A_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/347_TN_C_T3T4_MS.wav', 'path': 'resources/audio/TN/347_TN_C_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/101_TN_A_T4T1_WQ.wav', 'path': 'resources/audio/TN/101_TN_A_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/409_TN_D_T1T4_WS.wav', 'path': 'resources/audio/TN/409_TN_D_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/227_TN_B_T4T1_MS.wav', 'path': 'resources/audio/TN/227_TN_B_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/444_TN_D_T2T4_FS.wav', 'path': 'resources/audio/TN/444_TN_D_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/255_TN_B_T4T4_MQ.wav', 'path': 'resources/audio/TN/255_TN_B_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/276_TN_C_T1T3_FS.wav', 'path': 'resources/audio/TN/276_TN_C_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/466_TN_D_T3T3_IS.wav', 'path': 'resources/audio/TN/466_TN_D_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/108_TN_A_T4T2_FS.wav', 'path': 'resources/audio/TN/108_TN_A_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/421_TN_D_T2T1_WQ.wav', 'path': 'resources/audio/TN/421_TN_D_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/343_TN_C_T3T3_MQ.wav', 'path': 'resources/audio/TN/343_TN_C_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/506_TN_D_T4T4_IS.wav', 'path': 'resources/audio/TN/506_TN_D_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/039_TN_A_T2T1_MQ.wav', 'path': 'resources/audio/TN/039_TN_A_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/367_TN_C_T4T2_MQ.wav', 'path': 'resources/audio/TN/367_TN_C_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/391_TN_D_T1T1_MQ.wav', 'path': 'resources/audio/TN/391_TN_D_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/049_TN_A_T2T3_WS.wav', 'path': 'resources/audio/TN/049_TN_A_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/220_TN_B_T3T4_FS.wav', 'path': 'resources/audio/TN/220_TN_B_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/360_TN_C_T4T1_FQ.wav', 'path': 'resources/audio/TN/360_TN_C_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/393_TN_D_T1T2_WS.wav', 'path': 'resources/audio/TN/393_TN_D_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/082_TN_A_T3T3_IS.wav', 'path': 'resources/audio/TN/082_TN_A_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/427_TN_D_T2T2_MS.wav', 'path': 'resources/audio/TN/427_TN_D_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/206_TN_B_T3T2_IQ.wav', 'path': 'resources/audio/TN/206_TN_B_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/118_TN_A_T4T3_IQ.wav', 'path': 'resources/audio/TN/118_TN_A_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/290_TN_C_T2T1_IS.wav', 'path': 'resources/audio/TN/290_TN_C_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/500_TN_D_T4T3_FS.wav', 'path': 'resources/audio/TN/500_TN_D_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/259_TN_C_T1T1_MS.wav', 'path': 'resources/audio/TN/259_TN_C_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/479_TN_D_T3T4_MQ.wav', 'path': 'resources/audio/TN/479_TN_D_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/011_TN_A_T1T2_MS.wav', 'path': 'resources/audio/TN/011_TN_A_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/318_TN_C_T2T4_IQ.wav', 'path': 'resources/audio/TN/318_TN_C_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/243_TN_B_T4T3_MS.wav', 'path': 'resources/audio/TN/243_TN_B_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/047_TN_A_T2T2_MQ.wav', 'path': 'resources/audio/TN/047_TN_A_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/454_TN_D_T3T1_IQ.wav', 'path': 'resources/audio/TN/454_TN_D_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/021_TN_A_T1T3_WQ.wav', 'path': 'resources/audio/TN/021_TN_A_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/315_TN_C_T2T4_MS.wav', 'path': 'resources/audio/TN/315_TN_C_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/203_TN_B_T3T2_MS.wav', 'path': 'resources/audio/TN/203_TN_B_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/366_TN_C_T4T2_IQ.wav', 'path': 'resources/audio/TN/366_TN_C_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/424_TN_D_T2T1_FQ.wav', 'path': 'resources/audio/TN/424_TN_D_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/346_TN_C_T3T4_IS.wav', 'path': 'resources/audio/TN/346_TN_C_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/242_TN_B_T4T3_IS.wav', 'path': 'resources/audio/TN/242_TN_B_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/293_TN_C_T2T1_WQ.wav', 'path': 'resources/audio/TN/293_TN_C_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/223_TN_B_T3T4_MQ.wav', 'path': 'resources/audio/TN/223_TN_B_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/025_TN_A_T1T4_WS.wav', 'path': 'resources/audio/TN/025_TN_A_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/173_TN_B_T2T2_WQ.wav', 'path': 'resources/audio/TN/173_TN_B_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/372_TN_C_T4T3_FS.wav', 'path': 'resources/audio/TN/372_TN_C_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/426_TN_D_T2T2_IS.wav', 'path': 'resources/audio/TN/426_TN_D_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/090_TN_A_T3T4_IS.wav', 'path': 'resources/audio/TN/090_TN_A_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/279_TN_C_T1T3_MQ.wav', 'path': 'resources/audio/TN/279_TN_C_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/196_TN_B_T3T1_FS.wav', 'path': 'resources/audio/TN/196_TN_B_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/104_TN_A_T4T1_FQ.wav', 'path': 'resources/audio/TN/104_TN_A_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/412_TN_D_T1T4_FS.wav', 'path': 'resources/audio/TN/412_TN_D_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/254_TN_B_T4T4_IQ.wav', 'path': 'resources/audio/TN/254_TN_B_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/336_TN_C_T3T2_FQ.wav', 'path': 'resources/audio/TN/336_TN_C_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/403_TN_D_T1T3_MS.wav', 'path': 'resources/audio/TN/403_TN_D_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/177_TN_B_T2T3_WS.wav', 'path': 'resources/audio/TN/177_TN_B_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/288_TN_C_T1T4_FQ.wav', 'path': 'resources/audio/TN/288_TN_C_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/226_TN_B_T4T1_IS.wav', 'path': 'resources/audio/TN/226_TN_B_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/024_TN_A_T1T3_FQ.wav', 'path': 'resources/audio/TN/024_TN_A_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/503_TN_D_T4T3_MQ.wav', 'path': 'resources/audio/TN/503_TN_D_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/324_TN_C_T3T1_FS.wav', 'path': 'resources/audio/TN/324_TN_C_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/496_TN_D_T4T2_FQ.wav', 'path': 'resources/audio/TN/496_TN_D_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/005_TN_A_T1T1_WQ.wav', 'path': 'resources/audio/TN/005_TN_A_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/457_TN_D_T3T2_WS.wav', 'path': 'resources/audio/TN/457_TN_D_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/153_TN_B_T1T4_WS.wav', 'path': 'resources/audio/TN/153_TN_B_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/046_TN_A_T2T2_IQ.wav', 'path': 'resources/audio/TN/046_TN_A_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/258_TN_C_T1T1_IS.wav', 'path': 'resources/audio/TN/258_TN_C_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/451_TN_D_T3T1_MS.wav', 'path': 'resources/audio/TN/451_TN_D_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/305_TN_C_T2T3_WS.wav', 'path': 'resources/audio/TN/305_TN_C_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/469_TN_D_T3T3_WQ.wav', 'path': 'resources/audio/TN/469_TN_D_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/141_TN_B_T1T2_WQ.wav', 'path': 'resources/audio/TN/141_TN_B_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/123_TN_A_T4T4_MS.wav', 'path': 'resources/audio/TN/123_TN_A_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/478_TN_D_T3T4_IQ.wav', 'path': 'resources/audio/TN/478_TN_D_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/271_TN_C_T1T2_MQ.wav', 'path': 'resources/audio/TN/271_TN_C_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/060_TN_A_T2T4_FS.wav', 'path': 'resources/audio/TN/060_TN_A_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/150_TN_B_T1T3_IQ.wav', 'path': 'resources/audio/TN/150_TN_B_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/481_TN_D_T4T1_WS.wav', 'path': 'resources/audio/TN/481_TN_D_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/299_TN_C_T2T2_MS.wav', 'path': 'resources/audio/TN/299_TN_C_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/111_TN_A_T4T2_MQ.wav', 'path': 'resources/audio/TN/111_TN_A_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/167_TN_B_T2T1_MQ.wav', 'path': 'resources/audio/TN/167_TN_B_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/396_TN_D_T1T2_FS.wav', 'path': 'resources/audio/TN/396_TN_D_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/342_TN_C_T3T3_IQ.wav', 'path': 'resources/audio/TN/342_TN_C_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/236_TN_B_T4T2_FS.wav', 'path': 'resources/audio/TN/236_TN_B_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/010_TN_A_T1T2_IS.wav', 'path': 'resources/audio/TN/010_TN_A_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/447_TN_D_T2T4_MQ.wav', 'path': 'resources/audio/TN/447_TN_D_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/353_TN_C_T4T1_WS.wav', 'path': 'resources/audio/TN/353_TN_C_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/073_TN_A_T3T2_WS.wav', 'path': 'resources/audio/TN/073_TN_A_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/381_TN_C_T4T4_WQ.wav', 'path': 'resources/audio/TN/381_TN_C_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/216_TN_B_T3T3_FQ.wav', 'path': 'resources/audio/TN/216_TN_B_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/052_TN_A_T2T3_FS.wav', 'path': 'resources/audio/TN/052_TN_A_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/509_TN_D_T4T4_WQ.wav', 'path': 'resources/audio/TN/509_TN_D_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/131_TN_B_T1T1_MS.wav', 'path': 'resources/audio/TN/131_TN_B_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/085_TN_A_T3T3_WQ.wav', 'path': 'resources/audio/TN/085_TN_A_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/434_TN_D_T2T3_IS.wav', 'path': 'resources/audio/TN/434_TN_D_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/071_TN_A_T3T1_MQ.wav', 'path': 'resources/audio/TN/071_TN_A_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/192_TN_B_T2T4_FQ.wav', 'path': 'resources/audio/TN/192_TN_B_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/115_TN_A_T4T3_MS.wav', 'path': 'resources/audio/TN/115_TN_A_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/390_TN_D_T1T1_IQ.wav', 'path': 'resources/audio/TN/390_TN_D_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/038_TN_A_T2T1_IQ.wav', 'path': 'resources/audio/TN/038_TN_A_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/116_TN_A_T4T3_FS.wav', 'path': 'resources/audio/TN/116_TN_A_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/294_TN_C_T2T1_IQ.wav', 'path': 'resources/audio/TN/294_TN_C_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/099_TN_A_T4T1_MS.wav', 'path': 'resources/audio/TN/099_TN_A_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/337_TN_C_T3T3_WS.wav', 'path': 'resources/audio/TN/337_TN_C_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/006_TN_A_T1T1_IQ.wav', 'path': 'resources/audio/TN/006_TN_A_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/458_TN_D_T3T2_IS.wav', 'path': 'resources/audio/TN/458_TN_D_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/249_TN_B_T4T4_WS.wav', 'path': 'resources/audio/TN/249_TN_B_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/061_TN_A_T2T4_WQ.wav', 'path': 'resources/audio/TN/061_TN_A_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/145_TN_B_T1T3_WS.wav', 'path': 'resources/audio/TN/145_TN_B_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/439_TN_D_T2T3_MQ.wav', 'path': 'resources/audio/TN/439_TN_D_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/142_TN_B_T1T2_IQ.wav', 'path': 'resources/audio/TN/142_TN_B_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/325_TN_C_T3T1_WQ.wav', 'path': 'resources/audio/TN/325_TN_C_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/404_TN_D_T1T3_FS.wav', 'path': 'resources/audio/TN/404_TN_D_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/095_TN_A_T3T4_MQ.wav', 'path': 'resources/audio/TN/095_TN_A_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/174_TN_B_T2T2_IQ.wav', 'path': 'resources/audio/TN/174_TN_B_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/385_TN_D_T1T1_WS.wav', 'path': 'resources/audio/TN/385_TN_D_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/361_TN_C_T4T2_WS.wav', 'path': 'resources/audio/TN/361_TN_C_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/187_TN_B_T2T4_MS.wav', 'path': 'resources/audio/TN/187_TN_B_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/504_TN_D_T4T3_FQ.wav', 'path': 'resources/audio/TN/504_TN_D_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/280_TN_C_T1T3_FQ.wav', 'path': 'resources/audio/TN/280_TN_C_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/452_TN_D_T3T1_FS.wav', 'path': 'resources/audio/TN/452_TN_D_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/237_TN_B_T4T2_WQ.wav', 'path': 'resources/audio/TN/237_TN_B_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/026_TN_A_T1T4_IS.wav', 'path': 'resources/audio/TN/026_TN_A_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/204_TN_B_T3T2_FS.wav', 'path': 'resources/audio/TN/204_TN_B_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/316_TN_C_T2T4_FS.wav', 'path': 'resources/audio/TN/316_TN_C_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/224_TN_B_T3T4_FQ.wav', 'path': 'resources/audio/TN/224_TN_B_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/482_TN_D_T4T1_IS.wav', 'path': 'resources/audio/TN/482_TN_D_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/074_TN_A_T3T2_IS.wav', 'path': 'resources/audio/TN/074_TN_A_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/413_TN_D_T1T4_WQ.wav', 'path': 'resources/audio/TN/413_TN_D_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/231_TN_B_T4T1_MQ.wav', 'path': 'resources/audio/TN/231_TN_B_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/033_TN_A_T2T1_WS.wav', 'path': 'resources/audio/TN/033_TN_A_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/351_TN_C_T3T4_MQ.wav', 'path': 'resources/audio/TN/351_TN_C_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/448_TN_D_T2T4_FQ.wav', 'path': 'resources/audio/TN/448_TN_D_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/197_TN_B_T3T1_WQ.wav', 'path': 'resources/audio/TN/197_TN_B_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/419_TN_D_T2T1_MS.wav', 'path': 'resources/audio/TN/419_TN_D_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/373_TN_C_T4T3_WQ.wav', 'path': 'resources/audio/TN/373_TN_C_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/168_TN_B_T2T1_FQ.wav', 'path': 'resources/audio/TN/168_TN_B_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/015_TN_A_T1T2_MQ.wav', 'path': 'resources/audio/TN/015_TN_A_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/473_TN_D_T3T4_WS.wav', 'path': 'resources/audio/TN/473_TN_D_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/019_TN_A_T1T3_MS.wav', 'path': 'resources/audio/TN/019_TN_A_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/300_TN_C_T2T2_FS.wav', 'path': 'resources/audio/TN/300_TN_C_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/086_TN_A_T3T3_IQ.wav', 'path': 'resources/audio/TN/086_TN_A_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/178_TN_B_T2T3_IS.wav', 'path': 'resources/audio/TN/178_TN_B_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/510_TN_D_T4T4_IQ.wav', 'path': 'resources/audio/TN/510_TN_D_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/331_TN_C_T3T2_MS.wav', 'path': 'resources/audio/TN/331_TN_C_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/132_TN_B_T1T1_FS.wav', 'path': 'resources/audio/TN/132_TN_B_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/112_TN_A_T4T2_FQ.wav', 'path': 'resources/audio/TN/112_TN_A_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/470_TN_D_T3T3_IQ.wav', 'path': 'resources/audio/TN/470_TN_D_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/272_TN_C_T1T2_FQ.wav', 'path': 'resources/audio/TN/272_TN_C_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/041_TN_A_T2T2_WS.wav', 'path': 'resources/audio/TN/041_TN_A_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/382_TN_C_T4T4_IQ.wav', 'path': 'resources/audio/TN/382_TN_C_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/211_TN_B_T3T3_MS.wav', 'path': 'resources/audio/TN/211_TN_B_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/053_TN_A_T2T3_WQ.wav', 'path': 'resources/audio/TN/053_TN_A_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/154_TN_B_T1T4_IS.wav', 'path': 'resources/audio/TN/154_TN_B_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/491_TN_D_T4T2_MS.wav', 'path': 'resources/audio/TN/491_TN_D_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/283_TN_C_T1T4_MS.wav', 'path': 'resources/audio/TN/283_TN_C_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/072_TN_A_T3T1_FQ.wav', 'path': 'resources/audio/TN/072_TN_A_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/263_TN_C_T1T1_MQ.wav', 'path': 'resources/audio/TN/263_TN_C_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/247_TN_B_T4T3_MQ.wav', 'path': 'resources/audio/TN/247_TN_B_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/306_TN_C_T2T3_IS.wav', 'path': 'resources/audio/TN/306_TN_C_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/124_TN_A_T4T4_FS.wav', 'path': 'resources/audio/TN/124_TN_A_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/431_TN_D_T2T2_MQ.wav', 'path': 'resources/audio/TN/431_TN_D_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/354_TN_C_T4T1_IS.wav', 'path': 'resources/audio/TN/354_TN_C_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/397_TN_D_T1T2_WQ.wav', 'path': 'resources/audio/TN/397_TN_D_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/287_TN_C_T1T4_MQ.wav', 'path': 'resources/audio/TN/287_TN_C_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/084_TN_A_T3T3_FS.wav', 'path': 'resources/audio/TN/084_TN_A_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/358_TN_C_T4T1_IQ.wav', 'path': 'resources/audio/TN/358_TN_C_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/182_TN_B_T2T3_IQ.wav', 'path': 'resources/audio/TN/182_TN_B_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/508_TN_D_T4T4_FS.wav', 'path': 'resources/audio/TN/508_TN_D_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/341_TN_C_T3T3_WQ.wav', 'path': 'resources/audio/TN/341_TN_C_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/172_TN_B_T2T2_FS.wav', 'path': 'resources/audio/TN/172_TN_B_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/486_TN_D_T4T1_IQ.wav', 'path': 'resources/audio/TN/486_TN_D_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/195_TN_B_T3T1_MS.wav', 'path': 'resources/audio/TN/195_TN_B_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/495_TN_D_T4T2_MQ.wav', 'path': 'resources/audio/TN/495_TN_D_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/191_TN_B_T2T4_MQ.wav', 'path': 'resources/audio/TN/191_TN_B_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/345_TN_C_T3T4_WS.wav', 'path': 'resources/audio/TN/345_TN_C_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/136_TN_B_T1T1_FQ.wav', 'path': 'resources/audio/TN/136_TN_B_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/477_TN_D_T3T4_WQ.wav', 'path': 'resources/audio/TN/477_TN_D_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/257_TN_C_T1T1_WS.wav', 'path': 'resources/audio/TN/257_TN_C_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/433_TN_D_T2T3_WS.wav', 'path': 'resources/audio/TN/433_TN_D_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/078_TN_A_T3T2_IQ.wav', 'path': 'resources/audio/TN/078_TN_A_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/320_TN_C_T2T4_FQ.wav', 'path': 'resources/audio/TN/320_TN_C_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/225_TN_B_T4T1_WS.wav', 'path': 'resources/audio/TN/225_TN_B_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/304_TN_C_T2T2_FQ.wav', 'path': 'resources/audio/TN/304_TN_C_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/468_TN_D_T3T3_FS.wav', 'path': 'resources/audio/TN/468_TN_D_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/241_TN_B_T4T3_WS.wav', 'path': 'resources/audio/TN/241_TN_B_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/037_TN_A_T2T1_WQ.wav', 'path': 'resources/audio/TN/037_TN_A_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/411_TN_D_T1T4_MS.wav', 'path': 'resources/audio/TN/411_TN_D_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/235_TN_B_T4T2_MS.wav', 'path': 'resources/audio/TN/235_TN_B_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/462_TN_D_T3T2_IQ.wav', 'path': 'resources/audio/TN/462_TN_D_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/059_TN_A_T2T4_MS.wav', 'path': 'resources/audio/TN/059_TN_A_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/208_TN_B_T3T2_FQ.wav', 'path': 'resources/audio/TN/208_TN_B_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/292_TN_C_T2T1_FS.wav', 'path': 'resources/audio/TN/292_TN_C_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/158_TN_B_T1T4_IQ.wav', 'path': 'resources/audio/TN/158_TN_B_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/371_TN_C_T4T3_MS.wav', 'path': 'resources/audio/TN/371_TN_C_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/089_TN_A_T3T4_WS.wav', 'path': 'resources/audio/TN/089_TN_A_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/274_TN_C_T1T3_IS.wav', 'path': 'resources/audio/TN/274_TN_C_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/103_TN_A_T4T1_MQ.wav', 'path': 'resources/audio/TN/103_TN_A_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/218_TN_B_T3T4_IS.wav', 'path': 'resources/audio/TN/218_TN_B_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/442_TN_D_T2T4_IS.wav', 'path': 'resources/audio/TN/442_TN_D_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/266_TN_C_T1T2_IS.wav', 'path': 'resources/audio/TN/266_TN_C_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/120_TN_A_T4T3_FQ.wav', 'path': 'resources/audio/TN/120_TN_A_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/162_TN_B_T2T1_IS.wav', 'path': 'resources/audio/TN/162_TN_B_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/408_TN_D_T1T3_FQ.wav', 'path': 'resources/audio/TN/408_TN_D_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/128_TN_A_T4T4_FQ.wav', 'path': 'resources/audio/TN/128_TN_A_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/335_TN_C_T3T2_MQ.wav', 'path': 'resources/audio/TN/335_TN_C_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/395_TN_D_T1T2_MS.wav', 'path': 'resources/audio/TN/395_TN_D_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/380_TN_C_T4T4_FS.wav', 'path': 'resources/audio/TN/380_TN_C_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/045_TN_A_T2T2_WQ.wav', 'path': 'resources/audio/TN/045_TN_A_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/498_TN_D_T4T3_IS.wav', 'path': 'resources/audio/TN/498_TN_D_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/030_TN_A_T1T4_IQ.wav', 'path': 'resources/audio/TN/030_TN_A_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/365_TN_C_T4T2_WQ.wav', 'path': 'resources/audio/TN/365_TN_C_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/004_TN_A_T1T1_FS.wav', 'path': 'resources/audio/TN/004_TN_A_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/215_TN_B_T3T3_MQ.wav', 'path': 'resources/audio/TN/215_TN_B_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/009_TN_A_T1T2_WS.wav', 'path': 'resources/audio/TN/009_TN_A_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/253_TN_B_T4T4_WQ.wav', 'path': 'resources/audio/TN/253_TN_B_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/456_TN_D_T3T1_FQ.wav', 'path': 'resources/audio/TN/456_TN_D_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/106_TN_A_T4T2_IS.wav', 'path': 'resources/audio/TN/106_TN_A_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/423_TN_D_T2T1_MQ.wav', 'path': 'resources/audio/TN/423_TN_D_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/023_TN_A_T1T3_MQ.wav', 'path': 'resources/audio/TN/023_TN_A_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/425_TN_D_T2T2_WS.wav', 'path': 'resources/audio/TN/425_TN_D_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/140_TN_B_T1T2_FS.wav', 'path': 'resources/audio/TN/140_TN_B_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/051_TN_A_T2T3_MS.wav', 'path': 'resources/audio/TN/051_TN_A_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/149_TN_B_T1T3_WQ.wav', 'path': 'resources/audio/TN/149_TN_B_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/066_TN_A_T3T1_IS.wav', 'path': 'resources/audio/TN/066_TN_A_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/310_TN_C_T2T3_IQ.wav', 'path': 'resources/audio/TN/310_TN_C_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/389_TN_D_T1T1_WQ.wav', 'path': 'resources/audio/TN/389_TN_D_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/323_TN_C_T3T1_MS.wav', 'path': 'resources/audio/TN/323_TN_C_T3T1_MS.wav'},
    {'name': 'resources/instruction_tn.png', 'path': 'resources/instruction_tn.png'},
    {'name': 'resources/Beep.wav', 'path': 'resources/Beep.wav'},
    {'name': 'resources/1234.png', 'path': 'resources/1234.png'},
    {'name': 'resources/5_Pra_end.png', 'path': 'resources/5_Pra_end.png'},
    {'name': 'resources/6_Exp.png', 'path': 'resources/6_Exp.png'},
    {'name': 'resources/7_break.png', 'path': 'resources/7_break.png'},
    {'name': 'resources/8_end.png', 'path': 'resources/8_end.png'},
    {'name': 'resources/instruction_tn.png', 'path': 'resources/instruction_tn.png'},
    {'name': 'resources/1234.png', 'path': 'resources/1234.png'},
    {'name': 'resources/5_Pra_end.png', 'path': 'resources/5_Pra_end.png'},
    {'name': 'resources/6_Exp.png', 'path': 'resources/6_Exp.png'},
    {'name': 'resources/7_break.png', 'path': 'resources/7_break.png'},
    {'name': 'resources/8_end.png', 'path': 'resources/8_end.png'},
    {'name': 'resources/Beep.wav', 'path': 'resources/Beep.wav'},
    {'name': 'resources/practice_trials.csv', 'path': 'resources/practice_trials.csv'},
    {'name': 'resources/list1.csv', 'path': 'resources/list1.csv'},
    {'name': 'resources/list2.csv', 'path': 'resources/list2.csv'},
    {'name': 'resources/list3.csv', 'path': 'resources/list3.csv'},
    {'name': 'resources/list4.csv', 'path': 'resources/list4.csv'},
    {'name': 'resources/audio/TNP/001_TNP_zhi_T1T1_WS.wav', 'path': 'resources/audio/TNP/001_TNP_zhi_T1T1_WS.wav'},
    {'name': 'resources/audio/TNP/004_TNP_zhi_T4T2_FS.wav', 'path': 'resources/audio/TNP/004_TNP_zhi_T4T2_FS.wav'},
    {'name': 'resources/audio/TNP/006_TNP_zhi_T3T3_MS.wav', 'path': 'resources/audio/TNP/006_TNP_zhi_T3T3_MS.wav'},
    {'name': 'resources/audio/TNP/007_TNP_zhi_T2T4_IS.wav', 'path': 'resources/audio/TNP/007_TNP_zhi_T2T4_IS.wav'},
    {'name': 'resources/audio/TNP/010_TNP_hu_T4T1_FQ.wav', 'path': 'resources/audio/TNP/010_TNP_hu_T4T1_FQ.wav'},
    {'name': 'resources/audio/TNP/012_TNP_hu_T3T2_MQ.wav', 'path': 'resources/audio/TNP/012_TNP_hu_T3T2_MQ.wav'},
    {'name': 'resources/audio/TNP/013_TNP_hu_T2T3_IQ.wav', 'path': 'resources/audio/TNP/013_TNP_hu_T2T3_IQ.wav'},
    {'name': 'resources/audio/TNP/015_TNP_hu_T1T4_WQ.wav', 'path': 'resources/audio/TNP/015_TNP_hu_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/001_TN_A_T1T1_WS.wav', 'path': 'resources/audio/TN/001_TN_A_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/002_TN_A_T1T1_IS.wav', 'path': 'resources/audio/TN/002_TN_A_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/003_TN_A_T1T1_MS.wav', 'path': 'resources/audio/TN/003_TN_A_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/004_TN_A_T1T1_FS.wav', 'path': 'resources/audio/TN/004_TN_A_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/005_TN_A_T1T1_WQ.wav', 'path': 'resources/audio/TN/005_TN_A_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/006_TN_A_T1T1_IQ.wav', 'path': 'resources/audio/TN/006_TN_A_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/007_TN_A_T1T1_MQ.wav', 'path': 'resources/audio/TN/007_TN_A_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/008_TN_A_T1T1_FQ.wav', 'path': 'resources/audio/TN/008_TN_A_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/009_TN_A_T1T2_WS.wav', 'path': 'resources/audio/TN/009_TN_A_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/010_TN_A_T1T2_IS.wav', 'path': 'resources/audio/TN/010_TN_A_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/011_TN_A_T1T2_MS.wav', 'path': 'resources/audio/TN/011_TN_A_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/012_TN_A_T1T2_FS.wav', 'path': 'resources/audio/TN/012_TN_A_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/013_TN_A_T1T2_WQ.wav', 'path': 'resources/audio/TN/013_TN_A_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/014_TN_A_T1T2_IQ.wav', 'path': 'resources/audio/TN/014_TN_A_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/015_TN_A_T1T2_MQ.wav', 'path': 'resources/audio/TN/015_TN_A_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/016_TN_A_T1T2_FQ.wav', 'path': 'resources/audio/TN/016_TN_A_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/017_TN_A_T1T3_WS.wav', 'path': 'resources/audio/TN/017_TN_A_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/018_TN_A_T1T3_IS.wav', 'path': 'resources/audio/TN/018_TN_A_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/019_TN_A_T1T3_MS.wav', 'path': 'resources/audio/TN/019_TN_A_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/020_TN_A_T1T3_FS.wav', 'path': 'resources/audio/TN/020_TN_A_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/021_TN_A_T1T3_WQ.wav', 'path': 'resources/audio/TN/021_TN_A_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/022_TN_A_T1T3_IQ.wav', 'path': 'resources/audio/TN/022_TN_A_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/023_TN_A_T1T3_MQ.wav', 'path': 'resources/audio/TN/023_TN_A_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/024_TN_A_T1T3_FQ.wav', 'path': 'resources/audio/TN/024_TN_A_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/025_TN_A_T1T4_WS.wav', 'path': 'resources/audio/TN/025_TN_A_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/026_TN_A_T1T4_IS.wav', 'path': 'resources/audio/TN/026_TN_A_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/027_TN_A_T1T4_MS.wav', 'path': 'resources/audio/TN/027_TN_A_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/028_TN_A_T1T4_FS.wav', 'path': 'resources/audio/TN/028_TN_A_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/029_TN_A_T1T4_WQ.wav', 'path': 'resources/audio/TN/029_TN_A_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/030_TN_A_T1T4_IQ.wav', 'path': 'resources/audio/TN/030_TN_A_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/031_TN_A_T1T4_MQ.wav', 'path': 'resources/audio/TN/031_TN_A_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/032_TN_A_T1T4_FQ.wav', 'path': 'resources/audio/TN/032_TN_A_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/033_TN_A_T2T1_WS.wav', 'path': 'resources/audio/TN/033_TN_A_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/034_TN_A_T2T1_IS.wav', 'path': 'resources/audio/TN/034_TN_A_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/035_TN_A_T2T1_MS.wav', 'path': 'resources/audio/TN/035_TN_A_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/036_TN_A_T2T1_FS.wav', 'path': 'resources/audio/TN/036_TN_A_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/037_TN_A_T2T1_WQ.wav', 'path': 'resources/audio/TN/037_TN_A_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/038_TN_A_T2T1_IQ.wav', 'path': 'resources/audio/TN/038_TN_A_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/039_TN_A_T2T1_MQ.wav', 'path': 'resources/audio/TN/039_TN_A_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/040_TN_A_T2T1_FQ.wav', 'path': 'resources/audio/TN/040_TN_A_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/041_TN_A_T2T2_WS.wav', 'path': 'resources/audio/TN/041_TN_A_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/042_TN_A_T2T2_IS.wav', 'path': 'resources/audio/TN/042_TN_A_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/043_TN_A_T2T2_MS.wav', 'path': 'resources/audio/TN/043_TN_A_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/044_TN_A_T2T2_FS.wav', 'path': 'resources/audio/TN/044_TN_A_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/045_TN_A_T2T2_WQ.wav', 'path': 'resources/audio/TN/045_TN_A_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/046_TN_A_T2T2_IQ.wav', 'path': 'resources/audio/TN/046_TN_A_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/047_TN_A_T2T2_MQ.wav', 'path': 'resources/audio/TN/047_TN_A_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/048_TN_A_T2T2_FQ.wav', 'path': 'resources/audio/TN/048_TN_A_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/049_TN_A_T2T3_WS.wav', 'path': 'resources/audio/TN/049_TN_A_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/050_TN_A_T2T3_IS.wav', 'path': 'resources/audio/TN/050_TN_A_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/051_TN_A_T2T3_MS.wav', 'path': 'resources/audio/TN/051_TN_A_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/052_TN_A_T2T3_FS.wav', 'path': 'resources/audio/TN/052_TN_A_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/053_TN_A_T2T3_WQ.wav', 'path': 'resources/audio/TN/053_TN_A_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/054_TN_A_T2T3_IQ.wav', 'path': 'resources/audio/TN/054_TN_A_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/055_TN_A_T2T3_MQ.wav', 'path': 'resources/audio/TN/055_TN_A_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/056_TN_A_T2T3_FQ.wav', 'path': 'resources/audio/TN/056_TN_A_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/057_TN_A_T2T4_WS.wav', 'path': 'resources/audio/TN/057_TN_A_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/058_TN_A_T2T4_IS.wav', 'path': 'resources/audio/TN/058_TN_A_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/059_TN_A_T2T4_MS.wav', 'path': 'resources/audio/TN/059_TN_A_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/060_TN_A_T2T4_FS.wav', 'path': 'resources/audio/TN/060_TN_A_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/061_TN_A_T2T4_WQ.wav', 'path': 'resources/audio/TN/061_TN_A_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/062_TN_A_T2T4_IQ.wav', 'path': 'resources/audio/TN/062_TN_A_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/063_TN_A_T2T4_MQ.wav', 'path': 'resources/audio/TN/063_TN_A_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/064_TN_A_T2T4_FQ.wav', 'path': 'resources/audio/TN/064_TN_A_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/065_TN_A_T3T1_WS.wav', 'path': 'resources/audio/TN/065_TN_A_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/066_TN_A_T3T1_IS.wav', 'path': 'resources/audio/TN/066_TN_A_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/067_TN_A_T3T1_MS.wav', 'path': 'resources/audio/TN/067_TN_A_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/068_TN_A_T3T1_FS.wav', 'path': 'resources/audio/TN/068_TN_A_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/069_TN_A_T3T1_WQ.wav', 'path': 'resources/audio/TN/069_TN_A_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/070_TN_A_T3T1_IQ.wav', 'path': 'resources/audio/TN/070_TN_A_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/071_TN_A_T3T1_MQ.wav', 'path': 'resources/audio/TN/071_TN_A_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/072_TN_A_T3T1_FQ.wav', 'path': 'resources/audio/TN/072_TN_A_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/073_TN_A_T3T2_WS.wav', 'path': 'resources/audio/TN/073_TN_A_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/074_TN_A_T3T2_IS.wav', 'path': 'resources/audio/TN/074_TN_A_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/075_TN_A_T3T2_MS.wav', 'path': 'resources/audio/TN/075_TN_A_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/076_TN_A_T3T2_FS.wav', 'path': 'resources/audio/TN/076_TN_A_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/077_TN_A_T3T2_WQ.wav', 'path': 'resources/audio/TN/077_TN_A_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/078_TN_A_T3T2_IQ.wav', 'path': 'resources/audio/TN/078_TN_A_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/079_TN_A_T3T2_MQ.wav', 'path': 'resources/audio/TN/079_TN_A_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/080_TN_A_T3T2_FQ.wav', 'path': 'resources/audio/TN/080_TN_A_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/081_TN_A_T3T3_WS.wav', 'path': 'resources/audio/TN/081_TN_A_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/082_TN_A_T3T3_IS.wav', 'path': 'resources/audio/TN/082_TN_A_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/083_TN_A_T3T3_MS.wav', 'path': 'resources/audio/TN/083_TN_A_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/084_TN_A_T3T3_FS.wav', 'path': 'resources/audio/TN/084_TN_A_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/085_TN_A_T3T3_WQ.wav', 'path': 'resources/audio/TN/085_TN_A_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/086_TN_A_T3T3_IQ.wav', 'path': 'resources/audio/TN/086_TN_A_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/087_TN_A_T3T3_MQ.wav', 'path': 'resources/audio/TN/087_TN_A_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/088_TN_A_T3T3_FQ.wav', 'path': 'resources/audio/TN/088_TN_A_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/089_TN_A_T3T4_WS.wav', 'path': 'resources/audio/TN/089_TN_A_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/090_TN_A_T3T4_IS.wav', 'path': 'resources/audio/TN/090_TN_A_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/091_TN_A_T3T4_MS.wav', 'path': 'resources/audio/TN/091_TN_A_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/092_TN_A_T3T4_FS.wav', 'path': 'resources/audio/TN/092_TN_A_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/093_TN_A_T3T4_WQ.wav', 'path': 'resources/audio/TN/093_TN_A_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/094_TN_A_T3T4_IQ.wav', 'path': 'resources/audio/TN/094_TN_A_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/095_TN_A_T3T4_MQ.wav', 'path': 'resources/audio/TN/095_TN_A_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/096_TN_A_T3T4_FQ.wav', 'path': 'resources/audio/TN/096_TN_A_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/097_TN_A_T4T1_WS.wav', 'path': 'resources/audio/TN/097_TN_A_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/098_TN_A_T4T1_IS.wav', 'path': 'resources/audio/TN/098_TN_A_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/099_TN_A_T4T1_MS.wav', 'path': 'resources/audio/TN/099_TN_A_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/100_TN_A_T4T1_FS.wav', 'path': 'resources/audio/TN/100_TN_A_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/101_TN_A_T4T1_WQ.wav', 'path': 'resources/audio/TN/101_TN_A_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/102_TN_A_T4T1_IQ.wav', 'path': 'resources/audio/TN/102_TN_A_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/103_TN_A_T4T1_MQ.wav', 'path': 'resources/audio/TN/103_TN_A_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/104_TN_A_T4T1_FQ.wav', 'path': 'resources/audio/TN/104_TN_A_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/105_TN_A_T4T2_WS.wav', 'path': 'resources/audio/TN/105_TN_A_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/106_TN_A_T4T2_IS.wav', 'path': 'resources/audio/TN/106_TN_A_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/107_TN_A_T4T2_MS.wav', 'path': 'resources/audio/TN/107_TN_A_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/108_TN_A_T4T2_FS.wav', 'path': 'resources/audio/TN/108_TN_A_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/109_TN_A_T4T2_WQ.wav', 'path': 'resources/audio/TN/109_TN_A_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/110_TN_A_T4T2_IQ.wav', 'path': 'resources/audio/TN/110_TN_A_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/111_TN_A_T4T2_MQ.wav', 'path': 'resources/audio/TN/111_TN_A_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/112_TN_A_T4T2_FQ.wav', 'path': 'resources/audio/TN/112_TN_A_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/113_TN_A_T4T3_WS.wav', 'path': 'resources/audio/TN/113_TN_A_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/114_TN_A_T4T3_IS.wav', 'path': 'resources/audio/TN/114_TN_A_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/115_TN_A_T4T3_MS.wav', 'path': 'resources/audio/TN/115_TN_A_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/116_TN_A_T4T3_FS.wav', 'path': 'resources/audio/TN/116_TN_A_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/117_TN_A_T4T3_WQ.wav', 'path': 'resources/audio/TN/117_TN_A_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/118_TN_A_T4T3_IQ.wav', 'path': 'resources/audio/TN/118_TN_A_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/119_TN_A_T4T3_MQ.wav', 'path': 'resources/audio/TN/119_TN_A_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/120_TN_A_T4T3_FQ.wav', 'path': 'resources/audio/TN/120_TN_A_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/121_TN_A_T4T4_WS.wav', 'path': 'resources/audio/TN/121_TN_A_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/122_TN_A_T4T4_IS.wav', 'path': 'resources/audio/TN/122_TN_A_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/123_TN_A_T4T4_MS.wav', 'path': 'resources/audio/TN/123_TN_A_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/124_TN_A_T4T4_FS.wav', 'path': 'resources/audio/TN/124_TN_A_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/125_TN_A_T4T4_WQ.wav', 'path': 'resources/audio/TN/125_TN_A_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/126_TN_A_T4T4_IQ.wav', 'path': 'resources/audio/TN/126_TN_A_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/127_TN_A_T4T4_MQ.wav', 'path': 'resources/audio/TN/127_TN_A_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/128_TN_A_T4T4_FQ.wav', 'path': 'resources/audio/TN/128_TN_A_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/129_TN_B_T1T1_WS.wav', 'path': 'resources/audio/TN/129_TN_B_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/130_TN_B_T1T1_IS.wav', 'path': 'resources/audio/TN/130_TN_B_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/131_TN_B_T1T1_MS.wav', 'path': 'resources/audio/TN/131_TN_B_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/132_TN_B_T1T1_FS.wav', 'path': 'resources/audio/TN/132_TN_B_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/133_TN_B_T1T1_WQ.wav', 'path': 'resources/audio/TN/133_TN_B_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/134_TN_B_T1T1_IQ.wav', 'path': 'resources/audio/TN/134_TN_B_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/135_TN_B_T1T1_MQ.wav', 'path': 'resources/audio/TN/135_TN_B_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/136_TN_B_T1T1_FQ.wav', 'path': 'resources/audio/TN/136_TN_B_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/137_TN_B_T1T2_WS.wav', 'path': 'resources/audio/TN/137_TN_B_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/138_TN_B_T1T2_IS.wav', 'path': 'resources/audio/TN/138_TN_B_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/139_TN_B_T1T2_MS.wav', 'path': 'resources/audio/TN/139_TN_B_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/140_TN_B_T1T2_FS.wav', 'path': 'resources/audio/TN/140_TN_B_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/141_TN_B_T1T2_WQ.wav', 'path': 'resources/audio/TN/141_TN_B_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/142_TN_B_T1T2_IQ.wav', 'path': 'resources/audio/TN/142_TN_B_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/143_TN_B_T1T2_MQ.wav', 'path': 'resources/audio/TN/143_TN_B_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/144_TN_B_T1T2_FQ.wav', 'path': 'resources/audio/TN/144_TN_B_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/145_TN_B_T1T3_WS.wav', 'path': 'resources/audio/TN/145_TN_B_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/146_TN_B_T1T3_IS.wav', 'path': 'resources/audio/TN/146_TN_B_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/147_TN_B_T1T3_MS.wav', 'path': 'resources/audio/TN/147_TN_B_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/148_TN_B_T1T3_FS.wav', 'path': 'resources/audio/TN/148_TN_B_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/149_TN_B_T1T3_WQ.wav', 'path': 'resources/audio/TN/149_TN_B_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/150_TN_B_T1T3_IQ.wav', 'path': 'resources/audio/TN/150_TN_B_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/151_TN_B_T1T3_MQ.wav', 'path': 'resources/audio/TN/151_TN_B_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/152_TN_B_T1T3_FQ.wav', 'path': 'resources/audio/TN/152_TN_B_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/153_TN_B_T1T4_WS.wav', 'path': 'resources/audio/TN/153_TN_B_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/154_TN_B_T1T4_IS.wav', 'path': 'resources/audio/TN/154_TN_B_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/155_TN_B_T1T4_MS.wav', 'path': 'resources/audio/TN/155_TN_B_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/156_TN_B_T1T4_FS.wav', 'path': 'resources/audio/TN/156_TN_B_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/157_TN_B_T1T4_WQ.wav', 'path': 'resources/audio/TN/157_TN_B_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/158_TN_B_T1T4_IQ.wav', 'path': 'resources/audio/TN/158_TN_B_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/159_TN_B_T1T4_MQ.wav', 'path': 'resources/audio/TN/159_TN_B_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/160_TN_B_T1T4_FQ.wav', 'path': 'resources/audio/TN/160_TN_B_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/161_TN_B_T2T1_WS.wav', 'path': 'resources/audio/TN/161_TN_B_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/162_TN_B_T2T1_IS.wav', 'path': 'resources/audio/TN/162_TN_B_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/163_TN_B_T2T1_MS.wav', 'path': 'resources/audio/TN/163_TN_B_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/164_TN_B_T2T1_FS.wav', 'path': 'resources/audio/TN/164_TN_B_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/165_TN_B_T2T1_WQ.wav', 'path': 'resources/audio/TN/165_TN_B_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/166_TN_B_T2T1_IQ.wav', 'path': 'resources/audio/TN/166_TN_B_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/167_TN_B_T2T1_MQ.wav', 'path': 'resources/audio/TN/167_TN_B_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/168_TN_B_T2T1_FQ.wav', 'path': 'resources/audio/TN/168_TN_B_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/169_TN_B_T2T2_WS.wav', 'path': 'resources/audio/TN/169_TN_B_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/170_TN_B_T2T2_IS.wav', 'path': 'resources/audio/TN/170_TN_B_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/171_TN_B_T2T2_MS.wav', 'path': 'resources/audio/TN/171_TN_B_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/172_TN_B_T2T2_FS.wav', 'path': 'resources/audio/TN/172_TN_B_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/173_TN_B_T2T2_WQ.wav', 'path': 'resources/audio/TN/173_TN_B_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/174_TN_B_T2T2_IQ.wav', 'path': 'resources/audio/TN/174_TN_B_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/175_TN_B_T2T2_MQ.wav', 'path': 'resources/audio/TN/175_TN_B_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/176_TN_B_T2T2_FQ.wav', 'path': 'resources/audio/TN/176_TN_B_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/177_TN_B_T2T3_WS.wav', 'path': 'resources/audio/TN/177_TN_B_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/178_TN_B_T2T3_IS.wav', 'path': 'resources/audio/TN/178_TN_B_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/179_TN_B_T2T3_MS.wav', 'path': 'resources/audio/TN/179_TN_B_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/180_TN_B_T2T3_FS.wav', 'path': 'resources/audio/TN/180_TN_B_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/181_TN_B_T2T3_WQ.wav', 'path': 'resources/audio/TN/181_TN_B_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/182_TN_B_T2T3_IQ.wav', 'path': 'resources/audio/TN/182_TN_B_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/183_TN_B_T2T3_MQ.wav', 'path': 'resources/audio/TN/183_TN_B_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/184_TN_B_T2T3_FQ.wav', 'path': 'resources/audio/TN/184_TN_B_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/185_TN_B_T2T4_WS.wav', 'path': 'resources/audio/TN/185_TN_B_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/186_TN_B_T2T4_IS.wav', 'path': 'resources/audio/TN/186_TN_B_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/187_TN_B_T2T4_MS.wav', 'path': 'resources/audio/TN/187_TN_B_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/188_TN_B_T2T4_FS.wav', 'path': 'resources/audio/TN/188_TN_B_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/189_TN_B_T2T4_WQ.wav', 'path': 'resources/audio/TN/189_TN_B_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/190_TN_B_T2T4_IQ.wav', 'path': 'resources/audio/TN/190_TN_B_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/191_TN_B_T2T4_MQ.wav', 'path': 'resources/audio/TN/191_TN_B_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/192_TN_B_T2T4_FQ.wav', 'path': 'resources/audio/TN/192_TN_B_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/193_TN_B_T3T1_WS.wav', 'path': 'resources/audio/TN/193_TN_B_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/194_TN_B_T3T1_IS.wav', 'path': 'resources/audio/TN/194_TN_B_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/195_TN_B_T3T1_MS.wav', 'path': 'resources/audio/TN/195_TN_B_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/196_TN_B_T3T1_FS.wav', 'path': 'resources/audio/TN/196_TN_B_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/197_TN_B_T3T1_WQ.wav', 'path': 'resources/audio/TN/197_TN_B_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/198_TN_B_T3T1_IQ.wav', 'path': 'resources/audio/TN/198_TN_B_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/199_TN_B_T3T1_MQ.wav', 'path': 'resources/audio/TN/199_TN_B_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/200_TN_B_T3T1_FQ.wav', 'path': 'resources/audio/TN/200_TN_B_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/201_TN_B_T3T2_WS.wav', 'path': 'resources/audio/TN/201_TN_B_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/202_TN_B_T3T2_IS.wav', 'path': 'resources/audio/TN/202_TN_B_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/203_TN_B_T3T2_MS.wav', 'path': 'resources/audio/TN/203_TN_B_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/204_TN_B_T3T2_FS.wav', 'path': 'resources/audio/TN/204_TN_B_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/205_TN_B_T3T2_WQ.wav', 'path': 'resources/audio/TN/205_TN_B_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/206_TN_B_T3T2_IQ.wav', 'path': 'resources/audio/TN/206_TN_B_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/207_TN_B_T3T2_MQ.wav', 'path': 'resources/audio/TN/207_TN_B_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/208_TN_B_T3T2_FQ.wav', 'path': 'resources/audio/TN/208_TN_B_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/209_TN_B_T3T3_WS.wav', 'path': 'resources/audio/TN/209_TN_B_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/210_TN_B_T3T3_IS.wav', 'path': 'resources/audio/TN/210_TN_B_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/211_TN_B_T3T3_MS.wav', 'path': 'resources/audio/TN/211_TN_B_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/212_TN_B_T3T3_FS.wav', 'path': 'resources/audio/TN/212_TN_B_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/213_TN_B_T3T3_WQ.wav', 'path': 'resources/audio/TN/213_TN_B_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/214_TN_B_T3T3_IQ.wav', 'path': 'resources/audio/TN/214_TN_B_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/215_TN_B_T3T3_MQ.wav', 'path': 'resources/audio/TN/215_TN_B_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/216_TN_B_T3T3_FQ.wav', 'path': 'resources/audio/TN/216_TN_B_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/217_TN_B_T3T4_WS.wav', 'path': 'resources/audio/TN/217_TN_B_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/218_TN_B_T3T4_IS.wav', 'path': 'resources/audio/TN/218_TN_B_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/219_TN_B_T3T4_MS.wav', 'path': 'resources/audio/TN/219_TN_B_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/220_TN_B_T3T4_FS.wav', 'path': 'resources/audio/TN/220_TN_B_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/221_TN_B_T3T4_WQ.wav', 'path': 'resources/audio/TN/221_TN_B_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/222_TN_B_T3T4_IQ.wav', 'path': 'resources/audio/TN/222_TN_B_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/223_TN_B_T3T4_MQ.wav', 'path': 'resources/audio/TN/223_TN_B_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/224_TN_B_T3T4_FQ.wav', 'path': 'resources/audio/TN/224_TN_B_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/225_TN_B_T4T1_WS.wav', 'path': 'resources/audio/TN/225_TN_B_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/226_TN_B_T4T1_IS.wav', 'path': 'resources/audio/TN/226_TN_B_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/227_TN_B_T4T1_MS.wav', 'path': 'resources/audio/TN/227_TN_B_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/228_TN_B_T4T1_FS.wav', 'path': 'resources/audio/TN/228_TN_B_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/229_TN_B_T4T1_WQ.wav', 'path': 'resources/audio/TN/229_TN_B_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/230_TN_B_T4T1_IQ.wav', 'path': 'resources/audio/TN/230_TN_B_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/231_TN_B_T4T1_MQ.wav', 'path': 'resources/audio/TN/231_TN_B_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/232_TN_B_T4T1_FQ.wav', 'path': 'resources/audio/TN/232_TN_B_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/233_TN_B_T4T2_WS.wav', 'path': 'resources/audio/TN/233_TN_B_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/234_TN_B_T4T2_IS.wav', 'path': 'resources/audio/TN/234_TN_B_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/235_TN_B_T4T2_MS.wav', 'path': 'resources/audio/TN/235_TN_B_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/236_TN_B_T4T2_FS.wav', 'path': 'resources/audio/TN/236_TN_B_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/237_TN_B_T4T2_WQ.wav', 'path': 'resources/audio/TN/237_TN_B_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/238_TN_B_T4T2_IQ.wav', 'path': 'resources/audio/TN/238_TN_B_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/239_TN_B_T4T2_MQ.wav', 'path': 'resources/audio/TN/239_TN_B_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/240_TN_B_T4T2_FQ.wav', 'path': 'resources/audio/TN/240_TN_B_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/241_TN_B_T4T3_WS.wav', 'path': 'resources/audio/TN/241_TN_B_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/242_TN_B_T4T3_IS.wav', 'path': 'resources/audio/TN/242_TN_B_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/243_TN_B_T4T3_MS.wav', 'path': 'resources/audio/TN/243_TN_B_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/244_TN_B_T4T3_FS.wav', 'path': 'resources/audio/TN/244_TN_B_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/245_TN_B_T4T3_WQ.wav', 'path': 'resources/audio/TN/245_TN_B_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/246_TN_B_T4T3_IQ.wav', 'path': 'resources/audio/TN/246_TN_B_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/247_TN_B_T4T3_MQ.wav', 'path': 'resources/audio/TN/247_TN_B_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/248_TN_B_T4T3_FQ.wav', 'path': 'resources/audio/TN/248_TN_B_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/249_TN_B_T4T4_WS.wav', 'path': 'resources/audio/TN/249_TN_B_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/250_TN_B_T4T4_IS.wav', 'path': 'resources/audio/TN/250_TN_B_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/251_TN_B_T4T4_MS.wav', 'path': 'resources/audio/TN/251_TN_B_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/252_TN_B_T4T4_FS.wav', 'path': 'resources/audio/TN/252_TN_B_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/253_TN_B_T4T4_WQ.wav', 'path': 'resources/audio/TN/253_TN_B_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/254_TN_B_T4T4_IQ.wav', 'path': 'resources/audio/TN/254_TN_B_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/255_TN_B_T4T4_MQ.wav', 'path': 'resources/audio/TN/255_TN_B_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/256_TN_B_T4T4_FQ.wav', 'path': 'resources/audio/TN/256_TN_B_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/257_TN_C_T1T1_WS.wav', 'path': 'resources/audio/TN/257_TN_C_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/258_TN_C_T1T1_IS.wav', 'path': 'resources/audio/TN/258_TN_C_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/259_TN_C_T1T1_MS.wav', 'path': 'resources/audio/TN/259_TN_C_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/260_TN_C_T1T1_FS.wav', 'path': 'resources/audio/TN/260_TN_C_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/261_TN_C_T1T1_WQ.wav', 'path': 'resources/audio/TN/261_TN_C_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/262_TN_C_T1T1_IQ.wav', 'path': 'resources/audio/TN/262_TN_C_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/263_TN_C_T1T1_MQ.wav', 'path': 'resources/audio/TN/263_TN_C_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/264_TN_C_T1T1_FQ.wav', 'path': 'resources/audio/TN/264_TN_C_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/265_TN_C_T1T2_WS.wav', 'path': 'resources/audio/TN/265_TN_C_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/266_TN_C_T1T2_IS.wav', 'path': 'resources/audio/TN/266_TN_C_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/267_TN_C_T1T2_MS.wav', 'path': 'resources/audio/TN/267_TN_C_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/268_TN_C_T1T2_FS.wav', 'path': 'resources/audio/TN/268_TN_C_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/269_TN_C_T1T2_WQ.wav', 'path': 'resources/audio/TN/269_TN_C_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/270_TN_C_T1T2_IQ.wav', 'path': 'resources/audio/TN/270_TN_C_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/271_TN_C_T1T2_MQ.wav', 'path': 'resources/audio/TN/271_TN_C_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/272_TN_C_T1T2_FQ.wav', 'path': 'resources/audio/TN/272_TN_C_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/273_TN_C_T1T3_WS.wav', 'path': 'resources/audio/TN/273_TN_C_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/274_TN_C_T1T3_IS.wav', 'path': 'resources/audio/TN/274_TN_C_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/275_TN_C_T1T3_MS.wav', 'path': 'resources/audio/TN/275_TN_C_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/276_TN_C_T1T3_FS.wav', 'path': 'resources/audio/TN/276_TN_C_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/277_TN_C_T1T3_WQ.wav', 'path': 'resources/audio/TN/277_TN_C_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/278_TN_C_T1T3_IQ.wav', 'path': 'resources/audio/TN/278_TN_C_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/279_TN_C_T1T3_MQ.wav', 'path': 'resources/audio/TN/279_TN_C_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/280_TN_C_T1T3_FQ.wav', 'path': 'resources/audio/TN/280_TN_C_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/281_TN_C_T1T4_WS.wav', 'path': 'resources/audio/TN/281_TN_C_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/282_TN_C_T1T4_IS.wav', 'path': 'resources/audio/TN/282_TN_C_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/283_TN_C_T1T4_MS.wav', 'path': 'resources/audio/TN/283_TN_C_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/284_TN_C_T1T4_FS.wav', 'path': 'resources/audio/TN/284_TN_C_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/285_TN_C_T1T4_WQ.wav', 'path': 'resources/audio/TN/285_TN_C_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/286_TN_C_T1T4_IQ.wav', 'path': 'resources/audio/TN/286_TN_C_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/287_TN_C_T1T4_MQ.wav', 'path': 'resources/audio/TN/287_TN_C_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/288_TN_C_T1T4_FQ.wav', 'path': 'resources/audio/TN/288_TN_C_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/289_TN_C_T2T1_WS.wav', 'path': 'resources/audio/TN/289_TN_C_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/290_TN_C_T2T1_IS.wav', 'path': 'resources/audio/TN/290_TN_C_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/291_TN_C_T2T1_MS.wav', 'path': 'resources/audio/TN/291_TN_C_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/292_TN_C_T2T1_FS.wav', 'path': 'resources/audio/TN/292_TN_C_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/293_TN_C_T2T1_WQ.wav', 'path': 'resources/audio/TN/293_TN_C_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/294_TN_C_T2T1_IQ.wav', 'path': 'resources/audio/TN/294_TN_C_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/295_TN_C_T2T1_MQ.wav', 'path': 'resources/audio/TN/295_TN_C_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/296_TN_C_T2T1_FQ.wav', 'path': 'resources/audio/TN/296_TN_C_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/297_TN_C_T2T2_WS.wav', 'path': 'resources/audio/TN/297_TN_C_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/298_TN_C_T2T2_IS.wav', 'path': 'resources/audio/TN/298_TN_C_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/299_TN_C_T2T2_MS.wav', 'path': 'resources/audio/TN/299_TN_C_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/300_TN_C_T2T2_FS.wav', 'path': 'resources/audio/TN/300_TN_C_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/301_TN_C_T2T2_WQ.wav', 'path': 'resources/audio/TN/301_TN_C_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/302_TN_C_T2T2_IQ.wav', 'path': 'resources/audio/TN/302_TN_C_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/303_TN_C_T2T2_MQ.wav', 'path': 'resources/audio/TN/303_TN_C_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/304_TN_C_T2T2_FQ.wav', 'path': 'resources/audio/TN/304_TN_C_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/305_TN_C_T2T3_WS.wav', 'path': 'resources/audio/TN/305_TN_C_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/306_TN_C_T2T3_IS.wav', 'path': 'resources/audio/TN/306_TN_C_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/307_TN_C_T2T3_MS.wav', 'path': 'resources/audio/TN/307_TN_C_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/308_TN_C_T2T3_FS.wav', 'path': 'resources/audio/TN/308_TN_C_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/309_TN_C_T2T3_WQ.wav', 'path': 'resources/audio/TN/309_TN_C_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/310_TN_C_T2T3_IQ.wav', 'path': 'resources/audio/TN/310_TN_C_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/311_TN_C_T2T3_MQ.wav', 'path': 'resources/audio/TN/311_TN_C_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/312_TN_C_T2T3_FQ.wav', 'path': 'resources/audio/TN/312_TN_C_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/313_TN_C_T2T4_WS.wav', 'path': 'resources/audio/TN/313_TN_C_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/314_TN_C_T2T4_IS.wav', 'path': 'resources/audio/TN/314_TN_C_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/315_TN_C_T2T4_MS.wav', 'path': 'resources/audio/TN/315_TN_C_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/316_TN_C_T2T4_FS.wav', 'path': 'resources/audio/TN/316_TN_C_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/317_TN_C_T2T4_WQ.wav', 'path': 'resources/audio/TN/317_TN_C_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/318_TN_C_T2T4_IQ.wav', 'path': 'resources/audio/TN/318_TN_C_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/319_TN_C_T2T4_MQ.wav', 'path': 'resources/audio/TN/319_TN_C_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/320_TN_C_T2T4_FQ.wav', 'path': 'resources/audio/TN/320_TN_C_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/321_TN_C_T3T1_WS.wav', 'path': 'resources/audio/TN/321_TN_C_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/322_TN_C_T3T1_IS.wav', 'path': 'resources/audio/TN/322_TN_C_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/323_TN_C_T3T1_MS.wav', 'path': 'resources/audio/TN/323_TN_C_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/324_TN_C_T3T1_FS.wav', 'path': 'resources/audio/TN/324_TN_C_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/325_TN_C_T3T1_WQ.wav', 'path': 'resources/audio/TN/325_TN_C_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/326_TN_C_T3T1_IQ.wav', 'path': 'resources/audio/TN/326_TN_C_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/327_TN_C_T3T1_MQ.wav', 'path': 'resources/audio/TN/327_TN_C_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/328_TN_C_T3T1_FQ.wav', 'path': 'resources/audio/TN/328_TN_C_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/329_TN_C_T3T2_WS.wav', 'path': 'resources/audio/TN/329_TN_C_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/330_TN_C_T3T2_IS.wav', 'path': 'resources/audio/TN/330_TN_C_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/331_TN_C_T3T2_MS.wav', 'path': 'resources/audio/TN/331_TN_C_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/332_TN_C_T3T2_FS.wav', 'path': 'resources/audio/TN/332_TN_C_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/333_TN_C_T3T2_WQ.wav', 'path': 'resources/audio/TN/333_TN_C_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/334_TN_C_T3T2_IQ.wav', 'path': 'resources/audio/TN/334_TN_C_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/335_TN_C_T3T2_MQ.wav', 'path': 'resources/audio/TN/335_TN_C_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/336_TN_C_T3T2_FQ.wav', 'path': 'resources/audio/TN/336_TN_C_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/337_TN_C_T3T3_WS.wav', 'path': 'resources/audio/TN/337_TN_C_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/338_TN_C_T3T3_IS.wav', 'path': 'resources/audio/TN/338_TN_C_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/339_TN_C_T3T3_MS.wav', 'path': 'resources/audio/TN/339_TN_C_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/340_TN_C_T3T3_FS.wav', 'path': 'resources/audio/TN/340_TN_C_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/341_TN_C_T3T3_WQ.wav', 'path': 'resources/audio/TN/341_TN_C_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/342_TN_C_T3T3_IQ.wav', 'path': 'resources/audio/TN/342_TN_C_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/343_TN_C_T3T3_MQ.wav', 'path': 'resources/audio/TN/343_TN_C_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/344_TN_C_T3T3_FQ.wav', 'path': 'resources/audio/TN/344_TN_C_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/345_TN_C_T3T4_WS.wav', 'path': 'resources/audio/TN/345_TN_C_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/346_TN_C_T3T4_IS.wav', 'path': 'resources/audio/TN/346_TN_C_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/347_TN_C_T3T4_MS.wav', 'path': 'resources/audio/TN/347_TN_C_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/348_TN_C_T3T4_FS.wav', 'path': 'resources/audio/TN/348_TN_C_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/349_TN_C_T3T4_WQ.wav', 'path': 'resources/audio/TN/349_TN_C_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/350_TN_C_T3T4_IQ.wav', 'path': 'resources/audio/TN/350_TN_C_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/351_TN_C_T3T4_MQ.wav', 'path': 'resources/audio/TN/351_TN_C_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/352_TN_C_T3T4_FQ.wav', 'path': 'resources/audio/TN/352_TN_C_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/353_TN_C_T4T1_WS.wav', 'path': 'resources/audio/TN/353_TN_C_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/354_TN_C_T4T1_IS.wav', 'path': 'resources/audio/TN/354_TN_C_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/355_TN_C_T4T1_MS.wav', 'path': 'resources/audio/TN/355_TN_C_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/356_TN_C_T4T1_FS.wav', 'path': 'resources/audio/TN/356_TN_C_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/357_TN_C_T4T1_WQ.wav', 'path': 'resources/audio/TN/357_TN_C_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/358_TN_C_T4T1_IQ.wav', 'path': 'resources/audio/TN/358_TN_C_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/359_TN_C_T4T1_MQ.wav', 'path': 'resources/audio/TN/359_TN_C_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/360_TN_C_T4T1_FQ.wav', 'path': 'resources/audio/TN/360_TN_C_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/361_TN_C_T4T2_WS.wav', 'path': 'resources/audio/TN/361_TN_C_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/362_TN_C_T4T2_IS.wav', 'path': 'resources/audio/TN/362_TN_C_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/363_TN_C_T4T2_MS.wav', 'path': 'resources/audio/TN/363_TN_C_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/364_TN_C_T4T2_FS.wav', 'path': 'resources/audio/TN/364_TN_C_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/365_TN_C_T4T2_WQ.wav', 'path': 'resources/audio/TN/365_TN_C_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/366_TN_C_T4T2_IQ.wav', 'path': 'resources/audio/TN/366_TN_C_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/367_TN_C_T4T2_MQ.wav', 'path': 'resources/audio/TN/367_TN_C_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/368_TN_C_T4T2_FQ.wav', 'path': 'resources/audio/TN/368_TN_C_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/369_TN_C_T4T3_WS.wav', 'path': 'resources/audio/TN/369_TN_C_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/370_TN_C_T4T3_IS.wav', 'path': 'resources/audio/TN/370_TN_C_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/371_TN_C_T4T3_MS.wav', 'path': 'resources/audio/TN/371_TN_C_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/372_TN_C_T4T3_FS.wav', 'path': 'resources/audio/TN/372_TN_C_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/373_TN_C_T4T3_WQ.wav', 'path': 'resources/audio/TN/373_TN_C_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/374_TN_C_T4T3_IQ.wav', 'path': 'resources/audio/TN/374_TN_C_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/375_TN_C_T4T3_MQ.wav', 'path': 'resources/audio/TN/375_TN_C_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/376_TN_C_T4T3_FQ.wav', 'path': 'resources/audio/TN/376_TN_C_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/377_TN_C_T4T4_WS.wav', 'path': 'resources/audio/TN/377_TN_C_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/378_TN_C_T4T4_IS.wav', 'path': 'resources/audio/TN/378_TN_C_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/379_TN_C_T4T4_MS.wav', 'path': 'resources/audio/TN/379_TN_C_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/380_TN_C_T4T4_FS.wav', 'path': 'resources/audio/TN/380_TN_C_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/381_TN_C_T4T4_WQ.wav', 'path': 'resources/audio/TN/381_TN_C_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/382_TN_C_T4T4_IQ.wav', 'path': 'resources/audio/TN/382_TN_C_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/383_TN_C_T4T4_MQ.wav', 'path': 'resources/audio/TN/383_TN_C_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/384_TN_C_T4T4_FQ.wav', 'path': 'resources/audio/TN/384_TN_C_T4T4_FQ.wav'},
    {'name': 'resources/audio/TN/385_TN_D_T1T1_WS.wav', 'path': 'resources/audio/TN/385_TN_D_T1T1_WS.wav'},
    {'name': 'resources/audio/TN/386_TN_D_T1T1_IS.wav', 'path': 'resources/audio/TN/386_TN_D_T1T1_IS.wav'},
    {'name': 'resources/audio/TN/387_TN_D_T1T1_MS.wav', 'path': 'resources/audio/TN/387_TN_D_T1T1_MS.wav'},
    {'name': 'resources/audio/TN/388_TN_D_T1T1_FS.wav', 'path': 'resources/audio/TN/388_TN_D_T1T1_FS.wav'},
    {'name': 'resources/audio/TN/389_TN_D_T1T1_WQ.wav', 'path': 'resources/audio/TN/389_TN_D_T1T1_WQ.wav'},
    {'name': 'resources/audio/TN/390_TN_D_T1T1_IQ.wav', 'path': 'resources/audio/TN/390_TN_D_T1T1_IQ.wav'},
    {'name': 'resources/audio/TN/391_TN_D_T1T1_MQ.wav', 'path': 'resources/audio/TN/391_TN_D_T1T1_MQ.wav'},
    {'name': 'resources/audio/TN/392_TN_D_T1T1_FQ.wav', 'path': 'resources/audio/TN/392_TN_D_T1T1_FQ.wav'},
    {'name': 'resources/audio/TN/393_TN_D_T1T2_WS.wav', 'path': 'resources/audio/TN/393_TN_D_T1T2_WS.wav'},
    {'name': 'resources/audio/TN/394_TN_D_T1T2_IS.wav', 'path': 'resources/audio/TN/394_TN_D_T1T2_IS.wav'},
    {'name': 'resources/audio/TN/395_TN_D_T1T2_MS.wav', 'path': 'resources/audio/TN/395_TN_D_T1T2_MS.wav'},
    {'name': 'resources/audio/TN/396_TN_D_T1T2_FS.wav', 'path': 'resources/audio/TN/396_TN_D_T1T2_FS.wav'},
    {'name': 'resources/audio/TN/397_TN_D_T1T2_WQ.wav', 'path': 'resources/audio/TN/397_TN_D_T1T2_WQ.wav'},
    {'name': 'resources/audio/TN/398_TN_D_T1T2_IQ.wav', 'path': 'resources/audio/TN/398_TN_D_T1T2_IQ.wav'},
    {'name': 'resources/audio/TN/399_TN_D_T1T2_MQ.wav', 'path': 'resources/audio/TN/399_TN_D_T1T2_MQ.wav'},
    {'name': 'resources/audio/TN/400_TN_D_T1T2_FQ.wav', 'path': 'resources/audio/TN/400_TN_D_T1T2_FQ.wav'},
    {'name': 'resources/audio/TN/401_TN_D_T1T3_WS.wav', 'path': 'resources/audio/TN/401_TN_D_T1T3_WS.wav'},
    {'name': 'resources/audio/TN/402_TN_D_T1T3_IS.wav', 'path': 'resources/audio/TN/402_TN_D_T1T3_IS.wav'},
    {'name': 'resources/audio/TN/403_TN_D_T1T3_MS.wav', 'path': 'resources/audio/TN/403_TN_D_T1T3_MS.wav'},
    {'name': 'resources/audio/TN/404_TN_D_T1T3_FS.wav', 'path': 'resources/audio/TN/404_TN_D_T1T3_FS.wav'},
    {'name': 'resources/audio/TN/405_TN_D_T1T3_WQ.wav', 'path': 'resources/audio/TN/405_TN_D_T1T3_WQ.wav'},
    {'name': 'resources/audio/TN/406_TN_D_T1T3_IQ.wav', 'path': 'resources/audio/TN/406_TN_D_T1T3_IQ.wav'},
    {'name': 'resources/audio/TN/407_TN_D_T1T3_MQ.wav', 'path': 'resources/audio/TN/407_TN_D_T1T3_MQ.wav'},
    {'name': 'resources/audio/TN/408_TN_D_T1T3_FQ.wav', 'path': 'resources/audio/TN/408_TN_D_T1T3_FQ.wav'},
    {'name': 'resources/audio/TN/409_TN_D_T1T4_WS.wav', 'path': 'resources/audio/TN/409_TN_D_T1T4_WS.wav'},
    {'name': 'resources/audio/TN/410_TN_D_T1T4_IS.wav', 'path': 'resources/audio/TN/410_TN_D_T1T4_IS.wav'},
    {'name': 'resources/audio/TN/411_TN_D_T1T4_MS.wav', 'path': 'resources/audio/TN/411_TN_D_T1T4_MS.wav'},
    {'name': 'resources/audio/TN/412_TN_D_T1T4_FS.wav', 'path': 'resources/audio/TN/412_TN_D_T1T4_FS.wav'},
    {'name': 'resources/audio/TN/413_TN_D_T1T4_WQ.wav', 'path': 'resources/audio/TN/413_TN_D_T1T4_WQ.wav'},
    {'name': 'resources/audio/TN/414_TN_D_T1T4_IQ.wav', 'path': 'resources/audio/TN/414_TN_D_T1T4_IQ.wav'},
    {'name': 'resources/audio/TN/415_TN_D_T1T4_MQ.wav', 'path': 'resources/audio/TN/415_TN_D_T1T4_MQ.wav'},
    {'name': 'resources/audio/TN/416_TN_D_T1T4_FQ.wav', 'path': 'resources/audio/TN/416_TN_D_T1T4_FQ.wav'},
    {'name': 'resources/audio/TN/417_TN_D_T2T1_WS.wav', 'path': 'resources/audio/TN/417_TN_D_T2T1_WS.wav'},
    {'name': 'resources/audio/TN/418_TN_D_T2T1_IS.wav', 'path': 'resources/audio/TN/418_TN_D_T2T1_IS.wav'},
    {'name': 'resources/audio/TN/419_TN_D_T2T1_MS.wav', 'path': 'resources/audio/TN/419_TN_D_T2T1_MS.wav'},
    {'name': 'resources/audio/TN/420_TN_D_T2T1_FS.wav', 'path': 'resources/audio/TN/420_TN_D_T2T1_FS.wav'},
    {'name': 'resources/audio/TN/421_TN_D_T2T1_WQ.wav', 'path': 'resources/audio/TN/421_TN_D_T2T1_WQ.wav'},
    {'name': 'resources/audio/TN/422_TN_D_T2T1_IQ.wav', 'path': 'resources/audio/TN/422_TN_D_T2T1_IQ.wav'},
    {'name': 'resources/audio/TN/423_TN_D_T2T1_MQ.wav', 'path': 'resources/audio/TN/423_TN_D_T2T1_MQ.wav'},
    {'name': 'resources/audio/TN/424_TN_D_T2T1_FQ.wav', 'path': 'resources/audio/TN/424_TN_D_T2T1_FQ.wav'},
    {'name': 'resources/audio/TN/425_TN_D_T2T2_WS.wav', 'path': 'resources/audio/TN/425_TN_D_T2T2_WS.wav'},
    {'name': 'resources/audio/TN/426_TN_D_T2T2_IS.wav', 'path': 'resources/audio/TN/426_TN_D_T2T2_IS.wav'},
    {'name': 'resources/audio/TN/427_TN_D_T2T2_MS.wav', 'path': 'resources/audio/TN/427_TN_D_T2T2_MS.wav'},
    {'name': 'resources/audio/TN/428_TN_D_T2T2_FS.wav', 'path': 'resources/audio/TN/428_TN_D_T2T2_FS.wav'},
    {'name': 'resources/audio/TN/429_TN_D_T2T2_WQ.wav', 'path': 'resources/audio/TN/429_TN_D_T2T2_WQ.wav'},
    {'name': 'resources/audio/TN/430_TN_D_T2T2_IQ.wav', 'path': 'resources/audio/TN/430_TN_D_T2T2_IQ.wav'},
    {'name': 'resources/audio/TN/431_TN_D_T2T2_MQ.wav', 'path': 'resources/audio/TN/431_TN_D_T2T2_MQ.wav'},
    {'name': 'resources/audio/TN/432_TN_D_T2T2_FQ.wav', 'path': 'resources/audio/TN/432_TN_D_T2T2_FQ.wav'},
    {'name': 'resources/audio/TN/433_TN_D_T2T3_WS.wav', 'path': 'resources/audio/TN/433_TN_D_T2T3_WS.wav'},
    {'name': 'resources/audio/TN/434_TN_D_T2T3_IS.wav', 'path': 'resources/audio/TN/434_TN_D_T2T3_IS.wav'},
    {'name': 'resources/audio/TN/435_TN_D_T2T3_MS.wav', 'path': 'resources/audio/TN/435_TN_D_T2T3_MS.wav'},
    {'name': 'resources/audio/TN/436_TN_D_T2T3_FS.wav', 'path': 'resources/audio/TN/436_TN_D_T2T3_FS.wav'},
    {'name': 'resources/audio/TN/437_TN_D_T2T3_WQ.wav', 'path': 'resources/audio/TN/437_TN_D_T2T3_WQ.wav'},
    {'name': 'resources/audio/TN/438_TN_D_T2T3_IQ.wav', 'path': 'resources/audio/TN/438_TN_D_T2T3_IQ.wav'},
    {'name': 'resources/audio/TN/439_TN_D_T2T3_MQ.wav', 'path': 'resources/audio/TN/439_TN_D_T2T3_MQ.wav'},
    {'name': 'resources/audio/TN/440_TN_D_T2T3_FQ.wav', 'path': 'resources/audio/TN/440_TN_D_T2T3_FQ.wav'},
    {'name': 'resources/audio/TN/441_TN_D_T2T4_WS.wav', 'path': 'resources/audio/TN/441_TN_D_T2T4_WS.wav'},
    {'name': 'resources/audio/TN/442_TN_D_T2T4_IS.wav', 'path': 'resources/audio/TN/442_TN_D_T2T4_IS.wav'},
    {'name': 'resources/audio/TN/443_TN_D_T2T4_MS.wav', 'path': 'resources/audio/TN/443_TN_D_T2T4_MS.wav'},
    {'name': 'resources/audio/TN/444_TN_D_T2T4_FS.wav', 'path': 'resources/audio/TN/444_TN_D_T2T4_FS.wav'},
    {'name': 'resources/audio/TN/445_TN_D_T2T4_WQ.wav', 'path': 'resources/audio/TN/445_TN_D_T2T4_WQ.wav'},
    {'name': 'resources/audio/TN/446_TN_D_T2T4_IQ.wav', 'path': 'resources/audio/TN/446_TN_D_T2T4_IQ.wav'},
    {'name': 'resources/audio/TN/447_TN_D_T2T4_MQ.wav', 'path': 'resources/audio/TN/447_TN_D_T2T4_MQ.wav'},
    {'name': 'resources/audio/TN/448_TN_D_T2T4_FQ.wav', 'path': 'resources/audio/TN/448_TN_D_T2T4_FQ.wav'},
    {'name': 'resources/audio/TN/449_TN_D_T3T1_WS.wav', 'path': 'resources/audio/TN/449_TN_D_T3T1_WS.wav'},
    {'name': 'resources/audio/TN/450_TN_D_T3T1_IS.wav', 'path': 'resources/audio/TN/450_TN_D_T3T1_IS.wav'},
    {'name': 'resources/audio/TN/451_TN_D_T3T1_MS.wav', 'path': 'resources/audio/TN/451_TN_D_T3T1_MS.wav'},
    {'name': 'resources/audio/TN/452_TN_D_T3T1_FS.wav', 'path': 'resources/audio/TN/452_TN_D_T3T1_FS.wav'},
    {'name': 'resources/audio/TN/453_TN_D_T3T1_WQ.wav', 'path': 'resources/audio/TN/453_TN_D_T3T1_WQ.wav'},
    {'name': 'resources/audio/TN/454_TN_D_T3T1_IQ.wav', 'path': 'resources/audio/TN/454_TN_D_T3T1_IQ.wav'},
    {'name': 'resources/audio/TN/455_TN_D_T3T1_MQ.wav', 'path': 'resources/audio/TN/455_TN_D_T3T1_MQ.wav'},
    {'name': 'resources/audio/TN/456_TN_D_T3T1_FQ.wav', 'path': 'resources/audio/TN/456_TN_D_T3T1_FQ.wav'},
    {'name': 'resources/audio/TN/457_TN_D_T3T2_WS.wav', 'path': 'resources/audio/TN/457_TN_D_T3T2_WS.wav'},
    {'name': 'resources/audio/TN/458_TN_D_T3T2_IS.wav', 'path': 'resources/audio/TN/458_TN_D_T3T2_IS.wav'},
    {'name': 'resources/audio/TN/459_TN_D_T3T2_MS.wav', 'path': 'resources/audio/TN/459_TN_D_T3T2_MS.wav'},
    {'name': 'resources/audio/TN/460_TN_D_T3T2_FS.wav', 'path': 'resources/audio/TN/460_TN_D_T3T2_FS.wav'},
    {'name': 'resources/audio/TN/461_TN_D_T3T2_WQ.wav', 'path': 'resources/audio/TN/461_TN_D_T3T2_WQ.wav'},
    {'name': 'resources/audio/TN/462_TN_D_T3T2_IQ.wav', 'path': 'resources/audio/TN/462_TN_D_T3T2_IQ.wav'},
    {'name': 'resources/audio/TN/463_TN_D_T3T2_MQ.wav', 'path': 'resources/audio/TN/463_TN_D_T3T2_MQ.wav'},
    {'name': 'resources/audio/TN/464_TN_D_T3T2_FQ.wav', 'path': 'resources/audio/TN/464_TN_D_T3T2_FQ.wav'},
    {'name': 'resources/audio/TN/465_TN_D_T3T3_WS.wav', 'path': 'resources/audio/TN/465_TN_D_T3T3_WS.wav'},
    {'name': 'resources/audio/TN/466_TN_D_T3T3_IS.wav', 'path': 'resources/audio/TN/466_TN_D_T3T3_IS.wav'},
    {'name': 'resources/audio/TN/467_TN_D_T3T3_MS.wav', 'path': 'resources/audio/TN/467_TN_D_T3T3_MS.wav'},
    {'name': 'resources/audio/TN/468_TN_D_T3T3_FS.wav', 'path': 'resources/audio/TN/468_TN_D_T3T3_FS.wav'},
    {'name': 'resources/audio/TN/469_TN_D_T3T3_WQ.wav', 'path': 'resources/audio/TN/469_TN_D_T3T3_WQ.wav'},
    {'name': 'resources/audio/TN/470_TN_D_T3T3_IQ.wav', 'path': 'resources/audio/TN/470_TN_D_T3T3_IQ.wav'},
    {'name': 'resources/audio/TN/471_TN_D_T3T3_MQ.wav', 'path': 'resources/audio/TN/471_TN_D_T3T3_MQ.wav'},
    {'name': 'resources/audio/TN/472_TN_D_T3T3_FQ.wav', 'path': 'resources/audio/TN/472_TN_D_T3T3_FQ.wav'},
    {'name': 'resources/audio/TN/473_TN_D_T3T4_WS.wav', 'path': 'resources/audio/TN/473_TN_D_T3T4_WS.wav'},
    {'name': 'resources/audio/TN/474_TN_D_T3T4_IS.wav', 'path': 'resources/audio/TN/474_TN_D_T3T4_IS.wav'},
    {'name': 'resources/audio/TN/475_TN_D_T3T4_MS.wav', 'path': 'resources/audio/TN/475_TN_D_T3T4_MS.wav'},
    {'name': 'resources/audio/TN/476_TN_D_T3T4_FS.wav', 'path': 'resources/audio/TN/476_TN_D_T3T4_FS.wav'},
    {'name': 'resources/audio/TN/477_TN_D_T3T4_WQ.wav', 'path': 'resources/audio/TN/477_TN_D_T3T4_WQ.wav'},
    {'name': 'resources/audio/TN/478_TN_D_T3T4_IQ.wav', 'path': 'resources/audio/TN/478_TN_D_T3T4_IQ.wav'},
    {'name': 'resources/audio/TN/479_TN_D_T3T4_MQ.wav', 'path': 'resources/audio/TN/479_TN_D_T3T4_MQ.wav'},
    {'name': 'resources/audio/TN/480_TN_D_T3T4_FQ.wav', 'path': 'resources/audio/TN/480_TN_D_T3T4_FQ.wav'},
    {'name': 'resources/audio/TN/481_TN_D_T4T1_WS.wav', 'path': 'resources/audio/TN/481_TN_D_T4T1_WS.wav'},
    {'name': 'resources/audio/TN/482_TN_D_T4T1_IS.wav', 'path': 'resources/audio/TN/482_TN_D_T4T1_IS.wav'},
    {'name': 'resources/audio/TN/483_TN_D_T4T1_MS.wav', 'path': 'resources/audio/TN/483_TN_D_T4T1_MS.wav'},
    {'name': 'resources/audio/TN/484_TN_D_T4T1_FS.wav', 'path': 'resources/audio/TN/484_TN_D_T4T1_FS.wav'},
    {'name': 'resources/audio/TN/485_TN_D_T4T1_WQ.wav', 'path': 'resources/audio/TN/485_TN_D_T4T1_WQ.wav'},
    {'name': 'resources/audio/TN/486_TN_D_T4T1_IQ.wav', 'path': 'resources/audio/TN/486_TN_D_T4T1_IQ.wav'},
    {'name': 'resources/audio/TN/487_TN_D_T4T1_MQ.wav', 'path': 'resources/audio/TN/487_TN_D_T4T1_MQ.wav'},
    {'name': 'resources/audio/TN/488_TN_D_T4T1_FQ.wav', 'path': 'resources/audio/TN/488_TN_D_T4T1_FQ.wav'},
    {'name': 'resources/audio/TN/489_TN_D_T4T2_WS.wav', 'path': 'resources/audio/TN/489_TN_D_T4T2_WS.wav'},
    {'name': 'resources/audio/TN/490_TN_D_T4T2_IS.wav', 'path': 'resources/audio/TN/490_TN_D_T4T2_IS.wav'},
    {'name': 'resources/audio/TN/491_TN_D_T4T2_MS.wav', 'path': 'resources/audio/TN/491_TN_D_T4T2_MS.wav'},
    {'name': 'resources/audio/TN/492_TN_D_T4T2_FS.wav', 'path': 'resources/audio/TN/492_TN_D_T4T2_FS.wav'},
    {'name': 'resources/audio/TN/493_TN_D_T4T2_WQ.wav', 'path': 'resources/audio/TN/493_TN_D_T4T2_WQ.wav'},
    {'name': 'resources/audio/TN/494_TN_D_T4T2_IQ.wav', 'path': 'resources/audio/TN/494_TN_D_T4T2_IQ.wav'},
    {'name': 'resources/audio/TN/495_TN_D_T4T2_MQ.wav', 'path': 'resources/audio/TN/495_TN_D_T4T2_MQ.wav'},
    {'name': 'resources/audio/TN/496_TN_D_T4T2_FQ.wav', 'path': 'resources/audio/TN/496_TN_D_T4T2_FQ.wav'},
    {'name': 'resources/audio/TN/497_TN_D_T4T3_WS.wav', 'path': 'resources/audio/TN/497_TN_D_T4T3_WS.wav'},
    {'name': 'resources/audio/TN/498_TN_D_T4T3_IS.wav', 'path': 'resources/audio/TN/498_TN_D_T4T3_IS.wav'},
    {'name': 'resources/audio/TN/499_TN_D_T4T3_MS.wav', 'path': 'resources/audio/TN/499_TN_D_T4T3_MS.wav'},
    {'name': 'resources/audio/TN/500_TN_D_T4T3_FS.wav', 'path': 'resources/audio/TN/500_TN_D_T4T3_FS.wav'},
    {'name': 'resources/audio/TN/501_TN_D_T4T3_WQ.wav', 'path': 'resources/audio/TN/501_TN_D_T4T3_WQ.wav'},
    {'name': 'resources/audio/TN/502_TN_D_T4T3_IQ.wav', 'path': 'resources/audio/TN/502_TN_D_T4T3_IQ.wav'},
    {'name': 'resources/audio/TN/503_TN_D_T4T3_MQ.wav', 'path': 'resources/audio/TN/503_TN_D_T4T3_MQ.wav'},
    {'name': 'resources/audio/TN/504_TN_D_T4T3_FQ.wav', 'path': 'resources/audio/TN/504_TN_D_T4T3_FQ.wav'},
    {'name': 'resources/audio/TN/505_TN_D_T4T4_WS.wav', 'path': 'resources/audio/TN/505_TN_D_T4T4_WS.wav'},
    {'name': 'resources/audio/TN/506_TN_D_T4T4_IS.wav', 'path': 'resources/audio/TN/506_TN_D_T4T4_IS.wav'},
    {'name': 'resources/audio/TN/507_TN_D_T4T4_MS.wav', 'path': 'resources/audio/TN/507_TN_D_T4T4_MS.wav'},
    {'name': 'resources/audio/TN/508_TN_D_T4T4_FS.wav', 'path': 'resources/audio/TN/508_TN_D_T4T4_FS.wav'},
    {'name': 'resources/audio/TN/509_TN_D_T4T4_WQ.wav', 'path': 'resources/audio/TN/509_TN_D_T4T4_WQ.wav'},
    {'name': 'resources/audio/TN/510_TN_D_T4T4_IQ.wav', 'path': 'resources/audio/TN/510_TN_D_T4T4_IQ.wav'},
    {'name': 'resources/audio/TN/511_TN_D_T4T4_MQ.wav', 'path': 'resources/audio/TN/511_TN_D_T4T4_MQ.wav'},
    {'name': 'resources/audio/TN/512_TN_D_T4T4_FQ.wav', 'path': 'resources/audio/TN/512_TN_D_T4T4_FQ.wav'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);

async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.2.4';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + ((((("data/" + expInfo["participant"]) + "_") + expName) + "_") + expInfo["date"]));
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}

async function experimentInit() {
  // Initialize components for Routine "intro"
  introClock = new util.Clock();
  img_instr = new visual.ImageStim({
    win : psychoJS.window,
    name : 'img_instr', units : 'height', 
    image : 'resources/instruction_tn.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.777778, 1.0],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  key_intro = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Run 'Begin Experiment' code from code_setup
  pid = String(expInfo['participant']).replace(/[^0-9]/g, '');
   forced = String(expInfo['listNo'] || '').trim();
  if (['1','2','3','4'].indexOf(forced) >= 0) {
      myList = Number(forced);
  } else if (pid) {
      myList = (Number(pid) - 1) % 4 + 1;
  } else {
      myList = 1;
  }
  pracDone = 0;
  nrep = [0, 0, 0, 0];
  nrep[myList - 1] = 1;
  fbText = '';
  breakText = '';
  // Initialize components for Routine "beep_p"
  beep_pClock = new util.Clock();
  snd_beep_p = new sound.Sound({
      win: psychoJS.window,
      value: 'resources/Beep.wav',
      secs: 0.1,
      });
  snd_beep_p.setVolume(1.0);
  snd_beep_p.isPlaying = false;
  snd_beep_p.isFinished = false;
  // Initialize components for Routine "prac_trial"
  prac_trialClock = new util.Clock();
  snd_prac = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  snd_prac.setVolume(1.0);
  snd_prac.isPlaying = false;
  snd_prac.isFinished = false;
  fix_prac = new visual.TextStim({
    win: psychoJS.window,
    name: 'fix_prac',
    text: '+',
    font: 'Microsoft YaHei',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.06,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1.0,
    depth: -1.0 
  });
  
  marks_prac = new visual.ImageStim({
    win : psychoJS.window,
    name : 'marks_prac', units : 'height', 
    image : 'resources/1234.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.777778, 1.0],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  key_prac = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "prac_fb"
  prac_fbClock = new util.Clock();
  fb_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'fb_text',
    text: fbText,
    font: 'Microsoft YaHei',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.045,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1.0,
    depth: -1.0 
  });
  
  // Initialize components for Routine "pracend"
  pracendClock = new util.Clock();
  img_pracend = new visual.ImageStim({
    win : psychoJS.window,
    name : 'img_pracend', units : 'height', 
    image : 'resources/5_Pra_end.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.777778, 1.0],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  key_pracend = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "exp_intro"
  exp_introClock = new util.Clock();
  img_expintro = new visual.ImageStim({
    win : psychoJS.window,
    name : 'img_expintro', units : 'height', 
    image : 'resources/6_Exp.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.777778, 1.0],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  key_expintro = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "beep_e"
  beep_eClock = new util.Clock();
  snd_beep_e = new sound.Sound({
      win: psychoJS.window,
      value: 'resources/Beep.wav',
      secs: 0.1,
      });
  snd_beep_e.setVolume(1.0);
  snd_beep_e.isPlaying = false;
  snd_beep_e.isFinished = false;
  // Initialize components for Routine "exp_trial"
  exp_trialClock = new util.Clock();
  snd_exp = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  snd_exp.setVolume(1.0);
  snd_exp.isPlaying = false;
  snd_exp.isFinished = false;
  fix_exp = new visual.TextStim({
    win: psychoJS.window,
    name: 'fix_exp',
    text: '+',
    font: 'Microsoft YaHei',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.06,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1.0,
    depth: -1.0 
  });
  
  marks_exp = new visual.ImageStim({
    win : psychoJS.window,
    name : 'marks_exp', units : 'height', 
    image : 'resources/1234.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.777778, 1.0],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  key_iden = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "iti"
  itiClock = new util.Clock();
  // Initialize components for Routine "break_screen"
  break_screenClock = new util.Clock();
  img_break = new visual.ImageStim({
    win : psychoJS.window,
    name : 'img_break', units : 'height', 
    image : 'resources/7_break.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.777778, 1.0],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  txt_part = new visual.TextStim({
    win: psychoJS.window,
    name: 'txt_part',
    text: breakText,
    font: 'Microsoft YaHei',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.032,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1.0,
    depth: -2.0 
  });
  
  key_break = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "end_screen"
  end_screenClock = new util.Clock();
  img_end = new visual.ImageStim({
    win : psychoJS.window,
    name : 'img_end', units : 'height', 
    image : 'resources/8_end.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.777778, 1.0],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  key_end = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}

function introRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'intro' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    introClock.reset();
    routineTimer.reset();
    introMaxDurationReached = false;
    // update component parameters for each repeat
    key_intro.keys = undefined;
    key_intro.rt = undefined;
    _key_intro_allKeys = [];
    psychoJS.experiment.addData('intro.started', globalClock.getTime());
    introMaxDuration = null
    // keep track of which components have finished
    introComponents = [];
    introComponents.push(img_instr);
    introComponents.push(key_intro);
    
    for (const thisComponent of introComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}

function introRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'intro' ---
    // get current time
    t = introClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *img_instr* updates
    if (t >= 0 && img_instr.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      img_instr.tStart = t;  // (not accounting for frame time here)
      img_instr.frameNStart = frameN;  // exact frame index
      
      img_instr.setAutoDraw(true);
    }
    
    
    // if img_instr is active this frame...
    if (img_instr.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0 + 10.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (img_instr.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      img_instr.tStop = t;  // not accounting for scr refresh
      img_instr.frameNStop = frameN;  // exact frame index
      // update status
      img_instr.status = PsychoJS.Status.FINISHED;
      img_instr.setAutoDraw(false);
    }
    
    
    // *key_intro* updates
    if (t >= 0.0 && key_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_intro.tStart = t;  // (not accounting for frame time here)
      key_intro.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_intro.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_intro.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_intro.clearEvents(); });
    }
    
    // if key_intro is active this frame...
    if (key_intro.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_intro.getKeys({
        keyList: typeof ['return','space','num_enter'] === 'string' ? [['return','space','num_enter']] : ['return','space','num_enter'], 
        waitRelease: false
      });
      _key_intro_allKeys = _key_intro_allKeys.concat(theseKeys);
      if (_key_intro_allKeys.length > 0) {
        key_intro.keys = _key_intro_allKeys[0].name;  // just the first key pressed
        key_intro.rt = _key_intro_allKeys[0].rt;
        key_intro.duration = _key_intro_allKeys[0].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of introComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}

function introRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'intro' ---
    for (const thisComponent of introComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('intro.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_intro.corr, level);
    }
    psychoJS.experiment.addData('key_intro.keys', key_intro.keys);
    if (typeof key_intro.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_intro.rt', key_intro.rt);
        psychoJS.experiment.addData('key_intro.duration', key_intro.duration);
        routineTimer.reset();
        }
    
    key_intro.stop();
    // the Routine "intro" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}

function pracLoopLoopBegin(pracLoopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    pracLoop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 3, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'resources/practice_trials.csv',
      seed: undefined, name: 'pracLoop'
    });
    psychoJS.experiment.addLoop(pracLoop); // add the loop to the experiment
    currentLoop = pracLoop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisPracLoop of pracLoop) {
      snapshot = pracLoop.getSnapshot();
      pracLoopLoopScheduler.add(importConditions(snapshot));
      pracLoopLoopScheduler.add(beep_pRoutineBegin(snapshot));
      pracLoopLoopScheduler.add(beep_pRoutineEachFrame());
      pracLoopLoopScheduler.add(beep_pRoutineEnd(snapshot));
      pracLoopLoopScheduler.add(prac_trialRoutineBegin(snapshot));
      pracLoopLoopScheduler.add(prac_trialRoutineEachFrame());
      pracLoopLoopScheduler.add(prac_trialRoutineEnd(snapshot));
      pracLoopLoopScheduler.add(prac_fbRoutineBegin(snapshot));
      pracLoopLoopScheduler.add(prac_fbRoutineEachFrame());
      pracLoopLoopScheduler.add(prac_fbRoutineEnd(snapshot));
      pracLoopLoopScheduler.add(pracendRoutineBegin(snapshot));
      pracLoopLoopScheduler.add(pracendRoutineEachFrame());
      pracLoopLoopScheduler.add(pracendRoutineEnd(snapshot));
      pracLoopLoopScheduler.add(pracLoopLoopEndIteration(pracLoopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}

async function pracLoopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(pracLoop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function pracLoopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

function expLoop1LoopBegin(expLoop1LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    expLoop1 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: nrep[0], method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'resources/list1.csv',
      seed: undefined, name: 'expLoop1'
    });
    psychoJS.experiment.addLoop(expLoop1); // add the loop to the experiment
    currentLoop = expLoop1;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisExpLoop1 of expLoop1) {
      snapshot = expLoop1.getSnapshot();
      expLoop1LoopScheduler.add(importConditions(snapshot));
      expLoop1LoopScheduler.add(beep_eRoutineBegin(snapshot));
      expLoop1LoopScheduler.add(beep_eRoutineEachFrame());
      expLoop1LoopScheduler.add(beep_eRoutineEnd(snapshot));
      expLoop1LoopScheduler.add(exp_trialRoutineBegin(snapshot));
      expLoop1LoopScheduler.add(exp_trialRoutineEachFrame());
      expLoop1LoopScheduler.add(exp_trialRoutineEnd(snapshot));
      expLoop1LoopScheduler.add(itiRoutineBegin(snapshot));
      expLoop1LoopScheduler.add(itiRoutineEachFrame());
      expLoop1LoopScheduler.add(itiRoutineEnd(snapshot));
      expLoop1LoopScheduler.add(break_screenRoutineBegin(snapshot));
      expLoop1LoopScheduler.add(break_screenRoutineEachFrame());
      expLoop1LoopScheduler.add(break_screenRoutineEnd(snapshot));
      expLoop1LoopScheduler.add(expLoop1LoopEndIteration(expLoop1LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}

async function expLoop1LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(expLoop1);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function expLoop1LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

function expLoop2LoopBegin(expLoop2LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    expLoop2 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: nrep[1], method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'resources/list2.csv',
      seed: undefined, name: 'expLoop2'
    });
    psychoJS.experiment.addLoop(expLoop2); // add the loop to the experiment
    currentLoop = expLoop2;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisExpLoop2 of expLoop2) {
      snapshot = expLoop2.getSnapshot();
      expLoop2LoopScheduler.add(importConditions(snapshot));
      expLoop2LoopScheduler.add(beep_eRoutineBegin(snapshot));
      expLoop2LoopScheduler.add(beep_eRoutineEachFrame());
      expLoop2LoopScheduler.add(beep_eRoutineEnd(snapshot));
      expLoop2LoopScheduler.add(exp_trialRoutineBegin(snapshot));
      expLoop2LoopScheduler.add(exp_trialRoutineEachFrame());
      expLoop2LoopScheduler.add(exp_trialRoutineEnd(snapshot));
      expLoop2LoopScheduler.add(itiRoutineBegin(snapshot));
      expLoop2LoopScheduler.add(itiRoutineEachFrame());
      expLoop2LoopScheduler.add(itiRoutineEnd(snapshot));
      expLoop2LoopScheduler.add(break_screenRoutineBegin(snapshot));
      expLoop2LoopScheduler.add(break_screenRoutineEachFrame());
      expLoop2LoopScheduler.add(break_screenRoutineEnd(snapshot));
      expLoop2LoopScheduler.add(expLoop2LoopEndIteration(expLoop2LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}

async function expLoop2LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(expLoop2);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function expLoop2LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

function expLoop3LoopBegin(expLoop3LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    expLoop3 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: nrep[2], method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'resources/list3.csv',
      seed: undefined, name: 'expLoop3'
    });
    psychoJS.experiment.addLoop(expLoop3); // add the loop to the experiment
    currentLoop = expLoop3;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisExpLoop3 of expLoop3) {
      snapshot = expLoop3.getSnapshot();
      expLoop3LoopScheduler.add(importConditions(snapshot));
      expLoop3LoopScheduler.add(beep_eRoutineBegin(snapshot));
      expLoop3LoopScheduler.add(beep_eRoutineEachFrame());
      expLoop3LoopScheduler.add(beep_eRoutineEnd(snapshot));
      expLoop3LoopScheduler.add(exp_trialRoutineBegin(snapshot));
      expLoop3LoopScheduler.add(exp_trialRoutineEachFrame());
      expLoop3LoopScheduler.add(exp_trialRoutineEnd(snapshot));
      expLoop3LoopScheduler.add(itiRoutineBegin(snapshot));
      expLoop3LoopScheduler.add(itiRoutineEachFrame());
      expLoop3LoopScheduler.add(itiRoutineEnd(snapshot));
      expLoop3LoopScheduler.add(break_screenRoutineBegin(snapshot));
      expLoop3LoopScheduler.add(break_screenRoutineEachFrame());
      expLoop3LoopScheduler.add(break_screenRoutineEnd(snapshot));
      expLoop3LoopScheduler.add(expLoop3LoopEndIteration(expLoop3LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}

async function expLoop3LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(expLoop3);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function expLoop3LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

function expLoop4LoopBegin(expLoop4LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    expLoop4 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: nrep[3], method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'resources/list4.csv',
      seed: undefined, name: 'expLoop4'
    });
    psychoJS.experiment.addLoop(expLoop4); // add the loop to the experiment
    currentLoop = expLoop4;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisExpLoop4 of expLoop4) {
      snapshot = expLoop4.getSnapshot();
      expLoop4LoopScheduler.add(importConditions(snapshot));
      expLoop4LoopScheduler.add(beep_eRoutineBegin(snapshot));
      expLoop4LoopScheduler.add(beep_eRoutineEachFrame());
      expLoop4LoopScheduler.add(beep_eRoutineEnd(snapshot));
      expLoop4LoopScheduler.add(exp_trialRoutineBegin(snapshot));
      expLoop4LoopScheduler.add(exp_trialRoutineEachFrame());
      expLoop4LoopScheduler.add(exp_trialRoutineEnd(snapshot));
      expLoop4LoopScheduler.add(itiRoutineBegin(snapshot));
      expLoop4LoopScheduler.add(itiRoutineEachFrame());
      expLoop4LoopScheduler.add(itiRoutineEnd(snapshot));
      expLoop4LoopScheduler.add(break_screenRoutineBegin(snapshot));
      expLoop4LoopScheduler.add(break_screenRoutineEachFrame());
      expLoop4LoopScheduler.add(break_screenRoutineEnd(snapshot));
      expLoop4LoopScheduler.add(expLoop4LoopEndIteration(expLoop4LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}

async function expLoop4LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(expLoop4);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function expLoop4LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

function beep_pRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'beep_p' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    beep_pClock.reset(routineTimer.getTime());
    routineTimer.add(0.100000);
    beep_pMaxDurationReached = false;
    // update component parameters for each repeat
    snd_beep_p.isFinished = false;
    snd_beep_p.secs=0.1;
    snd_beep_p.setVolume(1.0);
    psychoJS.experiment.addData('beep_p.started', globalClock.getTime());
    // skip this Routine if its 'Skip if' condition is True
    continueRoutine = continueRoutine && !(pracDone);
    maxDurationReached = false
    beep_pMaxDuration = 0.1
    // keep track of which components have finished
    beep_pComponents = [];
    beep_pComponents.push(snd_beep_p);
    
    for (const thisComponent of beep_pComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}

function beep_pRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'beep_p' ---
    // get current time
    t = beep_pClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // is it time to end the Routine? (based on local clock)
    if (t > beep_pMaxDuration) {
        beep_pMaxDurationReached = true
        continueRoutine = false
    }
    if (snd_beep_p.status === STARTED) {
        snd_beep_p.isPlaying = true;
        if (t >= (snd_beep_p.getDuration() + snd_beep_p.tStart)) {
            snd_beep_p.isFinished = true;
        }
    }
    // start/stop snd_beep_p
    if (t >= 0.0 && snd_beep_p.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      snd_beep_p.tStart = t;  // (not accounting for frame time here)
      snd_beep_p.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ snd_beep_p.play(); });  // screen flip
      snd_beep_p.status = PsychoJS.Status.STARTED;
    }
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (snd_beep_p.status === PsychoJS.Status.STARTED && t >= frameRemains || snd_beep_p.isFinished) {
      // keep track of stop time/frame for later
      snd_beep_p.tStop = t;  // not accounting for scr refresh
      snd_beep_p.frameNStop = frameN;  // exact frame index
      // update status
      snd_beep_p.status = PsychoJS.Status.FINISHED;
      // stop playback
      snd_beep_p.stop();
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of beep_pComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}

function beep_pRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'beep_p' ---
    for (const thisComponent of beep_pComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('beep_p.stopped', globalClock.getTime());
    snd_beep_p.stop();  // ensure sound has stopped at end of Routine
    if (routineForceEnded) {
        routineTimer.reset();} else if (beep_pMaxDurationReached) {
        beep_pClock.add(beep_pMaxDuration);
    } else {
        beep_pClock.add(0.100000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}

function prac_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'prac_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    prac_trialClock.reset();
    routineTimer.reset();
    prac_trialMaxDurationReached = false;
    // update component parameters for each repeat
    snd_prac.isFinished = false;
    snd_prac.setValue(audioPath);
    snd_prac.secs=(StiDuration / 1000.0);
    snd_prac.setVolume(1.0);
    key_prac.keys = undefined;
    key_prac.rt = undefined;
    _key_prac_allKeys = [];
    psychoJS.experiment.addData('prac_trial.started', globalClock.getTime());
    // skip this Routine if its 'Skip if' condition is True
    continueRoutine = continueRoutine && !(pracDone);
    maxDurationReached = false
    prac_trialMaxDuration = null
    // keep track of which components have finished
    prac_trialComponents = [];
    prac_trialComponents.push(snd_prac);
    prac_trialComponents.push(fix_prac);
    prac_trialComponents.push(marks_prac);
    prac_trialComponents.push(key_prac);
    
    for (const thisComponent of prac_trialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}

function prac_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'prac_trial' ---
    // get current time
    t = prac_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    if (snd_prac.status === STARTED) {
        snd_prac.isPlaying = true;
        if (t >= (snd_prac.getDuration() + snd_prac.tStart)) {
            snd_prac.isFinished = true;
        }
    }
    // start/stop snd_prac
    if (t >= 0.0 && snd_prac.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      snd_prac.tStart = t;  // (not accounting for frame time here)
      snd_prac.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ snd_prac.play(); });  // screen flip
      snd_prac.status = PsychoJS.Status.STARTED;
    }
    frameRemains = 0.0 + (StiDuration / 1000.0) - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (snd_prac.status === PsychoJS.Status.STARTED && t >= frameRemains || snd_prac.isFinished) {
      // keep track of stop time/frame for later
      snd_prac.tStop = t;  // not accounting for scr refresh
      snd_prac.frameNStop = frameN;  // exact frame index
      // update status
      snd_prac.status = PsychoJS.Status.FINISHED;
      // stop playback
      snd_prac.stop();
    }
    
    // *fix_prac* updates
    if (t >= ((StiDuration / 1000.0) + 1.0) && fix_prac.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fix_prac.tStart = t;  // (not accounting for frame time here)
      fix_prac.frameNStart = frameN;  // exact frame index
      
      fix_prac.setAutoDraw(true);
    }
    
    
    // if fix_prac is active this frame...
    if (fix_prac.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = ((StiDuration / 1000.0) + 1.0) + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (fix_prac.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      fix_prac.tStop = t;  // not accounting for scr refresh
      fix_prac.frameNStop = frameN;  // exact frame index
      // update status
      fix_prac.status = PsychoJS.Status.FINISHED;
      fix_prac.setAutoDraw(false);
    }
    
    
    // *marks_prac* updates
    if (t >= ((StiDuration / 1000.0) + 1.5) && marks_prac.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      marks_prac.tStart = t;  // (not accounting for frame time here)
      marks_prac.frameNStart = frameN;  // exact frame index
      
      marks_prac.setAutoDraw(true);
    }
    
    
    // if marks_prac is active this frame...
    if (marks_prac.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = ((StiDuration / 1000.0) + 1.5) + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (marks_prac.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      marks_prac.tStop = t;  // not accounting for scr refresh
      marks_prac.frameNStop = frameN;  // exact frame index
      // update status
      marks_prac.status = PsychoJS.Status.FINISHED;
      marks_prac.setAutoDraw(false);
    }
    
    
    // *key_prac* updates
    if (t >= ((StiDuration / 1000.0) + 1.5) && key_prac.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_prac.tStart = t;  // (not accounting for frame time here)
      key_prac.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_prac.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_prac.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_prac.clearEvents(); });
    }
    frameRemains = ((StiDuration / 1000.0) + 1.5) + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (key_prac.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      key_prac.tStop = t;  // not accounting for scr refresh
      key_prac.frameNStop = frameN;  // exact frame index
      // update status
      key_prac.status = PsychoJS.Status.FINISHED;
      frameRemains = ((StiDuration / 1000.0) + 1.5) + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (key_prac.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        key_prac.tStop = t;  // not accounting for scr refresh
        key_prac.frameNStop = frameN;  // exact frame index
        // update status
        key_prac.status = PsychoJS.Status.FINISHED;
        key_prac.status = PsychoJS.Status.FINISHED;
          }
        
      }
      
      // if key_prac is active this frame...
      if (key_prac.status === PsychoJS.Status.STARTED) {
        let theseKeys = key_prac.getKeys({
          keyList: typeof ['1','2','3','4','num_1','num_2','num_3','num_4'] === 'string' ? [['1','2','3','4','num_1','num_2','num_3','num_4']] : ['1','2','3','4','num_1','num_2','num_3','num_4'], 
          waitRelease: false
        });
        _key_prac_allKeys = _key_prac_allKeys.concat(theseKeys);
        if (_key_prac_allKeys.length > 0) {
          key_prac.keys = _key_prac_allKeys[0].name;  // just the first key pressed
          key_prac.rt = _key_prac_allKeys[0].rt;
          key_prac.duration = _key_prac_allKeys[0].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      for (const thisComponent of prac_trialComponents)
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
          break;
        }
      
      // refresh the screen if continuing
      if (continueRoutine) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  function prac_trialRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'prac_trial' ---
      for (const thisComponent of prac_trialComponents) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      }
      psychoJS.experiment.addData('prac_trial.stopped', globalClock.getTime());
      snd_prac.stop();  // ensure sound has stopped at end of Routine
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(key_prac.corr, level);
      }
      psychoJS.experiment.addData('key_prac.keys', key_prac.keys);
      if (typeof key_prac.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('key_prac.rt', key_prac.rt);
          psychoJS.experiment.addData('key_prac.duration', key_prac.duration);
          routineTimer.reset();
          }
      
      key_prac.stop();
      // Run 'End Routine' code from code_prac_resp
      k = (key_prac.keys && key_prac.keys.length) ? String(key_prac.keys[0]) : '';
       MAP = {'num_1': '1', 'num_2': '2', 'num_3': '3', 'num_4': '4'};
       acc (MAP[k] !== undefined) ? MAP[k] : k;
       = (resp === String(Number(Answer))) ? 1 : 0;
      psychoJS.experiment.addData('resp', resp);
      psychoJS.experiment.addData('respKey', k);
      psychoJS.experiment.addData('acc', acc);
      psychoJS.experiment.addData('rt', ((key_prac.keys && key_prac.keys.length) ? key_prac.rt : ''));
      // the Routine "prac_trial" was not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  function prac_fbRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'prac_fb' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      prac_fbClock.reset(routineTimer.getTime());
      routineTimer.add(2.000000);
      prac_fbMaxDurationReached = false;
      // update component parameters for each repeat
      // Run 'Begin Routine' code from code_fb
      if (acc === 1) {
          fbHead = '正确';
      } else if (resp) {
          fbHead = '错误';
      } else {
          fbHead = '未作答';
      }
      fbText = fbHead + '\n' + FbText;
      psychoJS.experiment.addData('prac_fb.started', globalClock.getTime());
      // skip this Routine if its 'Skip if' condition is True
      continueRoutine = continueRoutine && !(pracDone);
      maxDurationReached = false
      prac_fbMaxDuration = null
      // keep track of which components have finished
      prac_fbComponents = [];
      prac_fbComponents.push(fb_text);
      
      for (const thisComponent of prac_fbComponents)
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
      return Scheduler.Event.NEXT;
    }
  }
  
  function prac_fbRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'prac_fb' ---
      // get current time
      t = prac_fbClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *fb_text* updates
      if (t >= 0 && fb_text.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        fb_text.tStart = t;  // (not accounting for frame time here)
        fb_text.frameNStart = frameN;  // exact frame index
        
        fb_text.setAutoDraw(true);
      }
      
      
      // if fb_text is active this frame...
      if (fb_text.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0 + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (fb_text.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        fb_text.tStop = t;  // not accounting for scr refresh
        fb_text.frameNStop = frameN;  // exact frame index
        // update status
        fb_text.status = PsychoJS.Status.FINISHED;
        fb_text.setAutoDraw(false);
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      for (const thisComponent of prac_fbComponents)
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
          break;
        }
      
      // refresh the screen if continuing
      if (continueRoutine && routineTimer.getTime() > 0) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  function prac_fbRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'prac_fb' ---
      for (const thisComponent of prac_fbComponents) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      }
      psychoJS.experiment.addData('prac_fb.stopped', globalClock.getTime());
      if (routineForceEnded) {
          routineTimer.reset();} else if (prac_fbMaxDurationReached) {
          prac_fbClock.add(prac_fbMaxDuration);
      } else {
          prac_fbClock.add(2.000000);
      }
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  function pracendRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'pracend' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      pracendClock.reset();
      routineTimer.reset();
      pracendMaxDurationReached = false;
      // update component parameters for each repeat
      key_pracend.keys = undefined;
      key_pracend.rt = undefined;
      _key_pracend_allKeys = [];
      psychoJS.experiment.addData('pracend.started', globalClock.getTime());
      // skip this Routine if its 'Skip if' condition is True
      continueRoutine = continueRoutine && !(pracDone);
      maxDurationReached = false
      pracendMaxDuration = null
      // keep track of which components have finished
      pracendComponents = [];
      pracendComponents.push(img_pracend);
      pracendComponents.push(key_pracend);
      
      for (const thisComponent of pracendComponents)
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
      return Scheduler.Event.NEXT;
    }
  }
  
  function pracendRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'pracend' ---
      // get current time
      t = pracendClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *img_pracend* updates
      if (t >= 0 && img_pracend.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        img_pracend.tStart = t;  // (not accounting for frame time here)
        img_pracend.frameNStart = frameN;  // exact frame index
        
        img_pracend.setAutoDraw(true);
      }
      
      
      // if img_pracend is active this frame...
      if (img_pracend.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0 + 10.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (img_pracend.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        img_pracend.tStop = t;  // not accounting for scr refresh
        img_pracend.frameNStop = frameN;  // exact frame index
        // update status
        img_pracend.status = PsychoJS.Status.FINISHED;
        img_pracend.setAutoDraw(false);
      }
      
      
      // *key_pracend* updates
      if (t >= 0.0 && key_pracend.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        key_pracend.tStart = t;  // (not accounting for frame time here)
        key_pracend.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { key_pracend.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { key_pracend.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { key_pracend.clearEvents(); });
      }
      
      // if key_pracend is active this frame...
      if (key_pracend.status === PsychoJS.Status.STARTED) {
        let theseKeys = key_pracend.getKeys({
          keyList: typeof ['1','2','num_1','num_2'] === 'string' ? [['1','2','num_1','num_2']] : ['1','2','num_1','num_2'], 
          waitRelease: false
        });
        _key_pracend_allKeys = _key_pracend_allKeys.concat(theseKeys);
        if (_key_pracend_allKeys.length > 0) {
          key_pracend.keys = _key_pracend_allKeys[0].name;  // just the first key pressed
          key_pracend.rt = _key_pracend_allKeys[0].rt;
          key_pracend.duration = _key_pracend_allKeys[0].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      for (const thisComponent of pracendComponents)
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
          break;
        }
      
      // refresh the screen if continuing
      if (continueRoutine) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  function pracendRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'pracend' ---
      for (const thisComponent of pracendComponents) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      }
      psychoJS.experiment.addData('pracend.stopped', globalClock.getTime());
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(key_pracend.corr, level);
      }
      psychoJS.experiment.addData('key_pracend.keys', key_pracend.keys);
      if (typeof key_pracend.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('key_pracend.rt', key_pracend.rt);
          psychoJS.experiment.addData('key_pracend.duration', key_pracend.duration);
          routineTimer.reset();
          }
      
      key_pracend.stop();
      // Run 'End Routine' code from code_pracend
      k = (key_pracend.keys && key_pracend.keys.length) ? key_pracend.keys[0] : '';
      pracDone = (String(k) === '1' || String(k) === 'num_1') ? 1 : 0;
      psychoJS.experiment.addData('phase', 'practice_end');
      psychoJS.experiment.addData('pracDone', pracDone);
      // the Routine "pracend" was not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  function exp_introRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'exp_intro' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      exp_introClock.reset();
      routineTimer.reset();
      exp_introMaxDurationReached = false;
      // update component parameters for each repeat
      key_expintro.keys = undefined;
      key_expintro.rt = undefined;
      _key_expintro_allKeys = [];
      psychoJS.experiment.addData('exp_intro.started', globalClock.getTime());
      exp_introMaxDuration = null
      // keep track of which components have finished
      exp_introComponents = [];
      exp_introComponents.push(img_expintro);
      exp_introComponents.push(key_expintro);
      
      for (const thisComponent of exp_introComponents)
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
      return Scheduler.Event.NEXT;
    }
  }
  
  function exp_introRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'exp_intro' ---
      // get current time
      t = exp_introClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *img_expintro* updates
      if (t >= 0 && img_expintro.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        img_expintro.tStart = t;  // (not accounting for frame time here)
        img_expintro.frameNStart = frameN;  // exact frame index
        
        img_expintro.setAutoDraw(true);
      }
      
      
      // if img_expintro is active this frame...
      if (img_expintro.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0 + 10.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (img_expintro.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        img_expintro.tStop = t;  // not accounting for scr refresh
        img_expintro.frameNStop = frameN;  // exact frame index
        // update status
        img_expintro.status = PsychoJS.Status.FINISHED;
        img_expintro.setAutoDraw(false);
      }
      
      
      // *key_expintro* updates
      if (t >= 0.0 && key_expintro.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        key_expintro.tStart = t;  // (not accounting for frame time here)
        key_expintro.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { key_expintro.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { key_expintro.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { key_expintro.clearEvents(); });
      }
      
      // if key_expintro is active this frame...
      if (key_expintro.status === PsychoJS.Status.STARTED) {
        let theseKeys = key_expintro.getKeys({
          keyList: typeof ['space','return'] === 'string' ? [['space','return']] : ['space','return'], 
          waitRelease: false
        });
        _key_expintro_allKeys = _key_expintro_allKeys.concat(theseKeys);
        if (_key_expintro_allKeys.length > 0) {
          key_expintro.keys = _key_expintro_allKeys[0].name;  // just the first key pressed
          key_expintro.rt = _key_expintro_allKeys[0].rt;
          key_expintro.duration = _key_expintro_allKeys[0].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      for (const thisComponent of exp_introComponents)
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
          break;
        }
      
      // refresh the screen if continuing
      if (continueRoutine) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  function exp_introRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'exp_intro' ---
      for (const thisComponent of exp_introComponents) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      }
      psychoJS.experiment.addData('exp_intro.stopped', globalClock.getTime());
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(key_expintro.corr, level);
      }
      psychoJS.experiment.addData('key_expintro.keys', key_expintro.keys);
      if (typeof key_expintro.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('key_expintro.rt', key_expintro.rt);
          psychoJS.experiment.addData('key_expintro.duration', key_expintro.duration);
          routineTimer.reset();
          }
      
      key_expintro.stop();
      // the Routine "exp_intro" was not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  function beep_eRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'beep_e' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      beep_eClock.reset(routineTimer.getTime());
      routineTimer.add(0.100000);
      beep_eMaxDurationReached = false;
      // update component parameters for each repeat
      snd_beep_e.isFinished = false;
      snd_beep_e.secs=0.1;
      snd_beep_e.setVolume(1.0);
      psychoJS.experiment.addData('beep_e.started', globalClock.getTime());
      beep_eMaxDuration = 0.1
      // keep track of which components have finished
      beep_eComponents = [];
      beep_eComponents.push(snd_beep_e);
      
      for (const thisComponent of beep_eComponents)
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
      return Scheduler.Event.NEXT;
    }
  }
  
  function beep_eRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'beep_e' ---
      // get current time
      t = beep_eClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      // is it time to end the Routine? (based on local clock)
      if (t > beep_eMaxDuration) {
          beep_eMaxDurationReached = true
          continueRoutine = false
      }
      if (snd_beep_e.status === STARTED) {
          snd_beep_e.isPlaying = true;
          if (t >= (snd_beep_e.getDuration() + snd_beep_e.tStart)) {
              snd_beep_e.isFinished = true;
          }
      }
      // start/stop snd_beep_e
      if (t >= 0.0 && snd_beep_e.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        snd_beep_e.tStart = t;  // (not accounting for frame time here)
        snd_beep_e.frameNStart = frameN;  // exact frame index
        
        psychoJS.window.callOnFlip(function(){ snd_beep_e.play(); });  // screen flip
        snd_beep_e.status = PsychoJS.Status.STARTED;
      }
      frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (snd_beep_e.status === PsychoJS.Status.STARTED && t >= frameRemains || snd_beep_e.isFinished) {
        // keep track of stop time/frame for later
        snd_beep_e.tStop = t;  // not accounting for scr refresh
        snd_beep_e.frameNStop = frameN;  // exact frame index
        // update status
        snd_beep_e.status = PsychoJS.Status.FINISHED;
        // stop playback
        snd_beep_e.stop();
      }
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      for (const thisComponent of beep_eComponents)
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
          break;
        }
      
      // refresh the screen if continuing
      if (continueRoutine && routineTimer.getTime() > 0) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  function beep_eRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'beep_e' ---
      for (const thisComponent of beep_eComponents) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      }
      psychoJS.experiment.addData('beep_e.stopped', globalClock.getTime());
      snd_beep_e.stop();  // ensure sound has stopped at end of Routine
      if (routineForceEnded) {
          routineTimer.reset();} else if (beep_eMaxDurationReached) {
          beep_eClock.add(beep_eMaxDuration);
      } else {
          beep_eClock.add(0.100000);
      }
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  function exp_trialRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'exp_trial' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      exp_trialClock.reset();
      routineTimer.reset();
      exp_trialMaxDurationReached = false;
      // update component parameters for each repeat
      snd_exp.isFinished = false;
      snd_exp.setValue(audioPath);
      snd_exp.secs=(StiDuration / 1000.0);
      snd_exp.setVolume(1.0);
      key_iden.keys = undefined;
      key_iden.rt = undefined;
      _key_iden_allKeys = [];
      psychoJS.experiment.addData('exp_trial.started', globalClock.getTime());
      exp_trialMaxDuration = null
      // keep track of which components have finished
      exp_trialComponents = [];
      exp_trialComponents.push(snd_exp);
      exp_trialComponents.push(fix_exp);
      exp_trialComponents.push(marks_exp);
      exp_trialComponents.push(key_iden);
      
      for (const thisComponent of exp_trialComponents)
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
      return Scheduler.Event.NEXT;
    }
  }
  
  function exp_trialRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'exp_trial' ---
      // get current time
      t = exp_trialClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      if (snd_exp.status === STARTED) {
          snd_exp.isPlaying = true;
          if (t >= (snd_exp.getDuration() + snd_exp.tStart)) {
              snd_exp.isFinished = true;
          }
      }
      // start/stop snd_exp
      if (t >= 0.0 && snd_exp.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        snd_exp.tStart = t;  // (not accounting for frame time here)
        snd_exp.frameNStart = frameN;  // exact frame index
        
        psychoJS.window.callOnFlip(function(){ snd_exp.play(); });  // screen flip
        snd_exp.status = PsychoJS.Status.STARTED;
      }
      frameRemains = 0.0 + (StiDuration / 1000.0) - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (snd_exp.status === PsychoJS.Status.STARTED && t >= frameRemains || snd_exp.isFinished) {
        // keep track of stop time/frame for later
        snd_exp.tStop = t;  // not accounting for scr refresh
        snd_exp.frameNStop = frameN;  // exact frame index
        // update status
        snd_exp.status = PsychoJS.Status.FINISHED;
        // stop playback
        snd_exp.stop();
      }
      
      // *fix_exp* updates
      if (t >= ((StiDuration / 1000.0) + 1.0) && fix_exp.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        fix_exp.tStart = t;  // (not accounting for frame time here)
        fix_exp.frameNStart = frameN;  // exact frame index
        
        fix_exp.setAutoDraw(true);
      }
      
      
      // if fix_exp is active this frame...
      if (fix_exp.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = ((StiDuration / 1000.0) + 1.0) + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (fix_exp.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        fix_exp.tStop = t;  // not accounting for scr refresh
        fix_exp.frameNStop = frameN;  // exact frame index
        // update status
        fix_exp.status = PsychoJS.Status.FINISHED;
        fix_exp.setAutoDraw(false);
      }
      
      
      // *marks_exp* updates
      if (t >= ((StiDuration / 1000.0) + 1.5) && marks_exp.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        marks_exp.tStart = t;  // (not accounting for frame time here)
        marks_exp.frameNStart = frameN;  // exact frame index
        
        marks_exp.setAutoDraw(true);
      }
      
      
      // if marks_exp is active this frame...
      if (marks_exp.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = ((StiDuration / 1000.0) + 1.5) + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (marks_exp.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        marks_exp.tStop = t;  // not accounting for scr refresh
        marks_exp.frameNStop = frameN;  // exact frame index
        // update status
        marks_exp.status = PsychoJS.Status.FINISHED;
        marks_exp.setAutoDraw(false);
      }
      
      
      // *key_iden* updates
      if (t >= ((StiDuration / 1000.0) + 1.5) && key_iden.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        key_iden.tStart = t;  // (not accounting for frame time here)
        key_iden.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { key_iden.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { key_iden.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { key_iden.clearEvents(); });
      }
      frameRemains = ((StiDuration / 1000.0) + 1.5) + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (key_iden.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        key_iden.tStop = t;  // not accounting for scr refresh
        key_iden.frameNStop = frameN;  // exact frame index
        // update status
        key_iden.status = PsychoJS.Status.FINISHED;
        frameRemains = ((StiDuration / 1000.0) + 1.5) + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (key_iden.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          key_iden.tStop = t;  // not accounting for scr refresh
          key_iden.frameNStop = frameN;  // exact frame index
          // update status
          key_iden.status = PsychoJS.Status.FINISHED;
          key_iden.status = PsychoJS.Status.FINISHED;
            }
          
        }
        
        // if key_iden is active this frame...
        if (key_iden.status === PsychoJS.Status.STARTED) {
          let theseKeys = key_iden.getKeys({
            keyList: typeof ['1','2','3','4','num_1','num_2','num_3','num_4'] === 'string' ? [['1','2','3','4','num_1','num_2','num_3','num_4']] : ['1','2','3','4','num_1','num_2','num_3','num_4'], 
            waitRelease: false
          });
          _key_iden_allKeys = _key_iden_allKeys.concat(theseKeys);
          if (_key_iden_allKeys.length > 0) {
            key_iden.keys = _key_iden_allKeys[0].name;  // just the first key pressed
            key_iden.rt = _key_iden_allKeys[0].rt;
            key_iden.duration = _key_iden_allKeys[0].duration;
            // a response ends the routine
            continueRoutine = false;
          }
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        for (const thisComponent of exp_trialComponents)
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
            break;
          }
        
        // refresh the screen if continuing
        if (continueRoutine) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    function exp_trialRoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'exp_trial' ---
        for (const thisComponent of exp_trialComponents) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        }
        psychoJS.experiment.addData('exp_trial.stopped', globalClock.getTime());
        snd_exp.stop();  // ensure sound has stopped at end of Routine
        // update the trial handler
        if (currentLoop instanceof MultiStairHandler) {
          currentLoop.addResponse(key_iden.corr, level);
        }
        psychoJS.experiment.addData('key_iden.keys', key_iden.keys);
        if (typeof key_iden.keys !== 'undefined') {  // we had a response
            psychoJS.experiment.addData('key_iden.rt', key_iden.rt);
            psychoJS.experiment.addData('key_iden.duration', key_iden.duration);
            routineTimer.reset();
            }
        
        key_iden.stop();
        // Run 'End Routine' code from code_exp
        k = (key_iden.keys && key_iden.keys.length) ? String(key_iden.keys[0]) : '';
         MAP = {'num_1': '1', 'num_2': '2', 'num_3': '3', 'num_4': '4'};
         acc (MAP[k] !== undefined) ? MAP[k] : k;
         = (resp === String(Number(Answer))) ? 1 : 0;
        psychoJS.experiment.addData('resp', resp);
        psychoJS.experiment.addData('respKey', k);
        psychoJS.experiment.addData('acc', acc);
        psychoJS.experiment.addData('rt', ((key_iden.keys && key_iden.keys.length) ? key_iden.rt : ''));
        showBreak = (Number(Trialcount) % 128 === 0) && (Number(Trialcount) <= 384);
        // the Routine "exp_trial" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset();
        
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    function itiRoutineBegin(snapshot) {
      return async function () {
        TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
        
        //--- Prepare to start Routine 'iti' ---
        t = 0;
        frameN = -1;
        continueRoutine = true; // until we're told otherwise
        // keep track of whether this Routine was forcibly ended
        routineForceEnded = false;
        itiClock.reset(routineTimer.getTime());
        routineTimer.add(0.400000);
        itiMaxDurationReached = false;
        // update component parameters for each repeat
        psychoJS.experiment.addData('iti.started', globalClock.getTime());
        itiMaxDuration = 0.4
        // keep track of which components have finished
        itiComponents = [];
        
        for (const thisComponent of itiComponents)
          if ('status' in thisComponent)
            thisComponent.status = PsychoJS.Status.NOT_STARTED;
        return Scheduler.Event.NEXT;
      }
    }
    
    function itiRoutineEachFrame() {
      return async function () {
        //--- Loop for each frame of Routine 'iti' ---
        // get current time
        t = itiClock.getTime();
        frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
        // update/draw components on each frame
        // is it time to end the Routine? (based on local clock)
        if (t > itiMaxDuration) {
            itiMaxDurationReached = true
            continueRoutine = false
        }
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        for (const thisComponent of itiComponents)
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
            break;
          }
        
        // refresh the screen if continuing
        if (continueRoutine && routineTimer.getTime() > 0) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    function itiRoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'iti' ---
        for (const thisComponent of itiComponents) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        }
        psychoJS.experiment.addData('iti.stopped', globalClock.getTime());
        if (routineForceEnded) {
            routineTimer.reset();} else if (itiMaxDurationReached) {
            itiClock.add(itiMaxDuration);
        } else {
            itiClock.add(0.400000);
        }
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    function break_screenRoutineBegin(snapshot) {
      return async function () {
        TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
        
        //--- Prepare to start Routine 'break_screen' ---
        t = 0;
        frameN = -1;
        continueRoutine = true; // until we're told otherwise
        // keep track of whether this Routine was forcibly ended
        routineForceEnded = false;
        break_screenClock.reset();
        routineTimer.reset();
        break_screenMaxDurationReached = false;
        // update component parameters for each repeat
        // Run 'Begin Routine' code from code_break
        breakText = '第 ' + String(Part) + ' / 4 部分结束';
        key_break.keys = undefined;
        key_break.rt = undefined;
        _key_break_allKeys = [];
        psychoJS.experiment.addData('break_screen.started', globalClock.getTime());
        // skip this Routine if its 'Skip if' condition is True
        continueRoutine = continueRoutine && !((! showBreak));
        maxDurationReached = false
        break_screenMaxDuration = null
        // keep track of which components have finished
        break_screenComponents = [];
        break_screenComponents.push(img_break);
        break_screenComponents.push(txt_part);
        break_screenComponents.push(key_break);
        
        for (const thisComponent of break_screenComponents)
          if ('status' in thisComponent)
            thisComponent.status = PsychoJS.Status.NOT_STARTED;
        return Scheduler.Event.NEXT;
      }
    }
    
    function break_screenRoutineEachFrame() {
      return async function () {
        //--- Loop for each frame of Routine 'break_screen' ---
        // get current time
        t = break_screenClock.getTime();
        frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
        // update/draw components on each frame
        
        // *img_break* updates
        if (t >= 0 && img_break.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          img_break.tStart = t;  // (not accounting for frame time here)
          img_break.frameNStart = frameN;  // exact frame index
          
          img_break.setAutoDraw(true);
        }
        
        
        // if img_break is active this frame...
        if (img_break.status === PsychoJS.Status.STARTED) {
        }
        
        frameRemains = 0 + 10.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (img_break.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          img_break.tStop = t;  // not accounting for scr refresh
          img_break.frameNStop = frameN;  // exact frame index
          // update status
          img_break.status = PsychoJS.Status.FINISHED;
          img_break.setAutoDraw(false);
        }
        
        
        // *txt_part* updates
        if (t >= 0 && txt_part.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          txt_part.tStart = t;  // (not accounting for frame time here)
          txt_part.frameNStart = frameN;  // exact frame index
          
          txt_part.setAutoDraw(true);
        }
        
        
        // if txt_part is active this frame...
        if (txt_part.status === PsychoJS.Status.STARTED) {
        }
        
        frameRemains = 0 + 10.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (txt_part.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          txt_part.tStop = t;  // not accounting for scr refresh
          txt_part.frameNStop = frameN;  // exact frame index
          // update status
          txt_part.status = PsychoJS.Status.FINISHED;
          txt_part.setAutoDraw(false);
        }
        
        
        // *key_break* updates
        if (t >= 0.0 && key_break.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          key_break.tStart = t;  // (not accounting for frame time here)
          key_break.frameNStart = frameN;  // exact frame index
          
          // keyboard checking is just starting
          psychoJS.window.callOnFlip(function() { key_break.clock.reset(); });  // t=0 on next screen flip
          psychoJS.window.callOnFlip(function() { key_break.start(); }); // start on screen flip
          psychoJS.window.callOnFlip(function() { key_break.clearEvents(); });
        }
        
        // if key_break is active this frame...
        if (key_break.status === PsychoJS.Status.STARTED) {
          let theseKeys = key_break.getKeys({
            keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
            waitRelease: false
          });
          _key_break_allKeys = _key_break_allKeys.concat(theseKeys);
          if (_key_break_allKeys.length > 0) {
            key_break.keys = _key_break_allKeys[0].name;  // just the first key pressed
            key_break.rt = _key_break_allKeys[0].rt;
            key_break.duration = _key_break_allKeys[0].duration;
            // a response ends the routine
            continueRoutine = false;
          }
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        for (const thisComponent of break_screenComponents)
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
            break;
          }
        
        // refresh the screen if continuing
        if (continueRoutine) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    function break_screenRoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'break_screen' ---
        for (const thisComponent of break_screenComponents) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        }
        psychoJS.experiment.addData('break_screen.stopped', globalClock.getTime());
        // update the trial handler
        if (currentLoop instanceof MultiStairHandler) {
          currentLoop.addResponse(key_break.corr, level);
        }
        psychoJS.experiment.addData('key_break.keys', key_break.keys);
        if (typeof key_break.keys !== 'undefined') {  // we had a response
            psychoJS.experiment.addData('key_break.rt', key_break.rt);
            psychoJS.experiment.addData('key_break.duration', key_break.duration);
            routineTimer.reset();
            }
        
        key_break.stop();
        // the Routine "break_screen" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset();
        
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    function end_screenRoutineBegin(snapshot) {
      return async function () {
        TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
        
        //--- Prepare to start Routine 'end_screen' ---
        t = 0;
        frameN = -1;
        continueRoutine = true; // until we're told otherwise
        // keep track of whether this Routine was forcibly ended
        routineForceEnded = false;
        end_screenClock.reset();
        routineTimer.reset();
        end_screenMaxDurationReached = false;
        // update component parameters for each repeat
        key_end.keys = undefined;
        key_end.rt = undefined;
        _key_end_allKeys = [];
        psychoJS.experiment.addData('end_screen.started', globalClock.getTime());
        end_screenMaxDuration = null
        // keep track of which components have finished
        end_screenComponents = [];
        end_screenComponents.push(img_end);
        end_screenComponents.push(key_end);
        
        for (const thisComponent of end_screenComponents)
          if ('status' in thisComponent)
            thisComponent.status = PsychoJS.Status.NOT_STARTED;
        return Scheduler.Event.NEXT;
      }
    }
    
    function end_screenRoutineEachFrame() {
      return async function () {
        //--- Loop for each frame of Routine 'end_screen' ---
        // get current time
        t = end_screenClock.getTime();
        frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
        // update/draw components on each frame
        
        // *img_end* updates
        if (t >= 0 && img_end.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          img_end.tStart = t;  // (not accounting for frame time here)
          img_end.frameNStart = frameN;  // exact frame index
          
          img_end.setAutoDraw(true);
        }
        
        
        // if img_end is active this frame...
        if (img_end.status === PsychoJS.Status.STARTED) {
        }
        
        frameRemains = 0 + 10.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (img_end.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          img_end.tStop = t;  // not accounting for scr refresh
          img_end.frameNStop = frameN;  // exact frame index
          // update status
          img_end.status = PsychoJS.Status.FINISHED;
          img_end.setAutoDraw(false);
        }
        
        
        // *key_end* updates
        if (t >= 0.0 && key_end.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          key_end.tStart = t;  // (not accounting for frame time here)
          key_end.frameNStart = frameN;  // exact frame index
          
          // keyboard checking is just starting
          psychoJS.window.callOnFlip(function() { key_end.clock.reset(); });  // t=0 on next screen flip
          psychoJS.window.callOnFlip(function() { key_end.start(); }); // start on screen flip
          psychoJS.window.callOnFlip(function() { key_end.clearEvents(); });
        }
        
        // if key_end is active this frame...
        if (key_end.status === PsychoJS.Status.STARTED) {
          let theseKeys = key_end.getKeys({
            keyList: typeof ['space','escape'] === 'string' ? [['space','escape']] : ['space','escape'], 
            waitRelease: false
          });
          _key_end_allKeys = _key_end_allKeys.concat(theseKeys);
          if (_key_end_allKeys.length > 0) {
            key_end.keys = _key_end_allKeys[0].name;  // just the first key pressed
            key_end.rt = _key_end_allKeys[0].rt;
            key_end.duration = _key_end_allKeys[0].duration;
            // a response ends the routine
            continueRoutine = false;
          }
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        for (const thisComponent of end_screenComponents)
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
            break;
          }
        
        // refresh the screen if continuing
        if (continueRoutine) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    function end_screenRoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'end_screen' ---
        for (const thisComponent of end_screenComponents) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        }
        psychoJS.experiment.addData('end_screen.stopped', globalClock.getTime());
        // update the trial handler
        if (currentLoop instanceof MultiStairHandler) {
          currentLoop.addResponse(key_end.corr, level);
        }
        psychoJS.experiment.addData('key_end.keys', key_end.keys);
        if (typeof key_end.keys !== 'undefined') {  // we had a response
            psychoJS.experiment.addData('key_end.rt', key_end.rt);
            psychoJS.experiment.addData('key_end.duration', key_end.duration);
            routineTimer.reset();
            }
        
        key_end.stop();
        // the Routine "end_screen" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset();
        
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    function importConditions(currentLoop) {
      return async function () {
        psychoJS.importAttributes(currentLoop.getCurrentTrial());
        return Scheduler.Event.NEXT;
        };
    }
    
    async function quitPsychoJS(message, isCompleted) {
      // Check for and save orphaned data
      if (psychoJS.experiment.isEntryEmpty()) {
        psychoJS.experiment.nextEntry();
      }
      psychoJS.window.close();
      psychoJS.quit({message: message, isCompleted: isCompleted});
      
      return Scheduler.Event.QUIT;
    }
