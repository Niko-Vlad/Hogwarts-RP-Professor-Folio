import type { RosterStudent, ClassLogEntry } from '../types/curriculum';

interface Props {
  student: RosterStudent;
  logbook: ClassLogEntry[];
  onEdit: (student: RosterStudent) => void;
}

export function StudentProfile({ student, logbook, onEdit }: Props) {
  const history = logbook.flatMap((entry) =>
    entry.attendance?.filter((record) => record.studentId === student.id) ?? []
  );
  const field = { background: 'var(--input-bg)', color: 'var(--ink)' };
  return (
    <div className="space-y-2 mt-1">
      <label className="flex justify-between items-center">Attendance
        <select aria-label={'Attendance for ' + student.name} style={field} value={student.attendance ?? ''}
          onChange={({ target }) => onEdit({ ...student, attendance: target.value as RosterStudent['attendance'] || undefined })}>
          <option value="">Unmarked</option>
          <option value="present">Present</option>
          <option value="absent">Absent</option>
        </select>
      </label>
      <details>
        <summary className="cursor-pointer">Profile · {history.filter((r) => r.status === 'present').length}/{history.length} attended</summary>
        <label className="block my-2">House
          <select className="ml-2" style={field} value={student.house ?? ''}
            onChange={({ target }) => onEdit({ ...student, house: target.value as RosterStudent['house'] || undefined })}>
            <option value="">Unassigned</option>
            {['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'].map((house) =>
              <option key={house} value={house.toLowerCase()}>{house}</option>)}
          </select>
        </label>
        <textarea aria-label={'Notes for ' + student.name} placeholder="Student notes" rows={2}
          className="w-full p-2 rounded-lg" style={field} value={student.profileNotes ?? ''}
          onChange={({ target }) => onEdit({ ...student, profileNotes: target.value })} />
      </details>
    </div>
  );
}
