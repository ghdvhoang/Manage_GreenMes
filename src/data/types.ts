export type TestStatus = 'PASS' | 'FAIL' | 'PENDING';
export type TestSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface Module {
  id: string;
  code: string;
  title: string;
  description: string;
}

export interface Testcase {
  id: string;
  moduleId: string;
  subFeature: string;
  title: string;
  description: string;
  status: TestStatus;
  severity: TestSeverity;
  note: string;
  tester: string;
  testedAt: string | null; // ISO Date String or null
}

export interface Settings {
  defaultTesterName: string;
}
