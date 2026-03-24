import React, { useState } from 'react';
import {
  StyleSheet, SafeAreaView, FlatList, Text, View,
  TextInput, TouchableOpacity, Modal, ScrollView,
  Platform, StatusBar,
} from 'react-native';
import { CheckBox } from '@rneui/themed';
import { LinearGradient } from 'expo-linear-gradient';

// ── Data ──────────────────────────────────────────────────────
const INITIAL_PROJECTS = [
  {
    key: 'p1',
    title: 'Interface design',
    gradient: ['#f4a07a', '#e8607a', '#c94b8a'],
    tasks: [
      { key: '1', description: 'Create wireframes', completed: true },
      { key: '2', description: 'Define color palette', completed: true },
      { key: '3', description: 'Design components', completed: true },
      { key: '4', description: 'Prototype interactions', completed: true },
      { key: '5', description: 'User testing', completed: true },
      { key: '6', description: 'Accessibility review', completed: true },
      { key: '7', description: 'Developer handoff', completed: false },
      { key: '8', description: 'Final QA pass', completed: false },
    ],
  },
  {
    key: 'p2',
    title: 'Conduct research',
    gradient: ['#1a9e9e', '#0d7a7a', '#0a5f5f'],
    tasks: [
      { key: '1', description: 'Define research goals', completed: true },
      { key: '2', description: 'Recruit participants', completed: true },
      { key: '3', description: 'Conduct interviews', completed: true },
      { key: '4', description: 'Synthesize findings', completed: true },
      { key: '5', description: 'Present results', completed: true },
      { key: '6', description: 'Write report', completed: false },
    ],
  },
];

// ── SVG Icons ─────────────────────────────────────────────────
const IconPerson = () => (
  <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
    <circle cx="9" cy="6" r="4.5" stroke="white" strokeWidth="1.8"/>
    <path d="M1 20c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

const IconDots = () => (
  <svg width="4" height="18" viewBox="0 0 4 18" fill="white">
    <circle cx="2" cy="2" r="2"/>
    <circle cx="2" cy="9" r="2"/>
    <circle cx="2" cy="16" r="2"/>
  </svg>
);

const IconGear = ({ color = '#888' }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.8"/>
    <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
      stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

const IconHome = ({ color = '#888' }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z"
      stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
    <path d="M9 21V12h6v9" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
  </svg>
);

const IconPlus = ({ color = 'white', size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 5v14M5 12h14" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
  </svg>
);

const IconClose = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M1 1l12 12M13 1L1 13" stroke="#333" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const IconClock = ({ color = '#888' }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8"/>
    <path d="M12 7v5l3 3" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

const IconBell = ({ color = '#888' }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M6 10a6 6 0 1112 0c0 3.5 1.5 5 1.5 5H4.5S6 13.5 6 10z"
      stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
    <path d="M10 17a2 2 0 004 0" stroke={color} strokeWidth="1.8"/>
  </svg>
);

const IconSliders = ({ color = '#888' }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M4 6h16M4 12h16M4 18h16" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    <circle cx="8" cy="6" r="2" fill="white" stroke={color} strokeWidth="1.8"/>
    <circle cx="16" cy="12" r="2" fill="white" stroke={color} strokeWidth="1.8"/>
    <circle cx="10" cy="18" r="2" fill="white" stroke={color} strokeWidth="1.8"/>
  </svg>
);

const IconCalendar = ({ color = '#888' }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="5" width="18" height="16" rx="2" stroke={color} strokeWidth="1.8"/>
    <path d="M3 10h18M8 3v4M16 3v4" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

const IconTrash = ({ color = '#e8607a' }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconEdit = ({ color = '#333' }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
      stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
      stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

const IconChecklist = ({ color = '#333' }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M9 11l3 3L22 4" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"
      stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

// ── Circular Progress ─────────────────────────────────────────
function CircularProgress({ percent }) {
  const size = 52, stroke = 3;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  return (
    <View style={prog.wrap}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size/2} cy={size/2} r={r}
          stroke="rgba(255,255,255,0.25)" strokeWidth={stroke} fill="transparent"/>
        <circle cx={size/2} cy={size/2} r={r}
          stroke="white" strokeWidth={stroke} fill="transparent"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`}/>
      </svg>
      <Text style={prog.txt}>{percent}%</Text>
    </View>
  );
}
const prog = StyleSheet.create({
  wrap: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center' },
  txt: { position: 'absolute', color: '#fff', fontSize: 11, fontWeight: '700' },
});

// ── Project Card ──────────────────────────────────────────────
function ProjectCard({ project, onMenuPress, onCardPress }) {
  const done = project.tasks.filter((t) => t.completed).length;
  const total = project.tasks.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <TouchableOpacity style={pc.wrap} activeOpacity={0.88} onPress={onCardPress}>
      <LinearGradient
        colors={project.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={pc.gradient}>
        {/* subtle circle decoration */}
        <View style={pc.circle} />
        <View style={pc.inner}>
          <View style={pc.top}>
            <Text style={pc.title}>{project.title}</Text>
            <TouchableOpacity
              style={pc.menuBtn}
              onPress={(e) => { e.stopPropagation?.(); onMenuPress(); }}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
              <IconDots />
            </TouchableOpacity>
          </View>
          <View style={pc.bottom}>
            <View style={pc.stats}>
              <IconPerson />
              <View style={{ marginLeft: 10 }}>
                <Text style={pc.count}>{done}/{total}</Text>
                <Text style={pc.sub}>Completed tasks</Text>
              </View>
            </View>
            <CircularProgress percent={pct} />
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}
const pc = StyleSheet.create({
  wrap: { borderRadius: 24, marginBottom: 18, overflow: 'hidden',
    elevation: 6, shadowColor: '#000', shadowOpacity: 0.2,
    shadowRadius: 12, shadowOffset: { width: 0, height: 5 } },
  gradient: { borderRadius: 24, overflow: 'hidden' },
  circle: { position: 'absolute', right: -30, top: -30,
    width: 160, height: 160, borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.08)' },
  inner: { padding: 24, paddingBottom: 22 },
  top: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: 44 },
  title: { color: '#fff', fontSize: 24, fontWeight: '800', flex: 1 },
  menuBtn: { padding: 4, marginTop: 2 },
  bottom: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-end' },
  stats: { flexDirection: 'row', alignItems: 'center' },
  count: { color: '#fff', fontSize: 20, fontWeight: '700' },
  sub: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
});

// ── Action Sheet ──────────────────────────────────────────────
function ActionSheet({ visible, onClose, onRename, onDelete, onViewTasks }) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <TouchableOpacity style={as.backdrop} activeOpacity={1} onPress={onClose}>
        <View style={as.sheet}>
          <View style={as.handle} />
          <TouchableOpacity style={as.option} onPress={onViewTasks}>
            <IconChecklist color="#333" />
            <Text style={as.optionTxt}>View Tasks</Text>
          </TouchableOpacity>
          <View style={as.divider} />
          <TouchableOpacity style={as.option} onPress={onRename}>
            <IconEdit color="#333" />
            <Text style={as.optionTxt}>Rename Project</Text>
          </TouchableOpacity>
          <View style={as.divider} />
          <TouchableOpacity style={as.option} onPress={onDelete}>
            <IconTrash color="#e8607a" />
            <Text style={[as.optionTxt, { color: '#e8607a' }]}>Delete Project</Text>
          </TouchableOpacity>
          <TouchableOpacity style={as.cancelBtn} onPress={onClose}>
            <Text style={as.cancelTxt}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}
const as = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 28,
    borderTopRightRadius: 28, paddingHorizontal: 20, paddingBottom: 36, paddingTop: 12 },
  handle: { width: 40, height: 4, backgroundColor: '#ddd',
    borderRadius: 2, alignSelf: 'center', marginBottom: 16 },
  option: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, gap: 14 },
  optionTxt: { fontSize: 16, color: '#111', fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#f0f0f0' },
  cancelBtn: { marginTop: 12, backgroundColor: '#f5f5f5', borderRadius: 50,
    paddingVertical: 14, alignItems: 'center' },
  cancelTxt: { fontSize: 16, color: '#333', fontWeight: '700' },
});

// ── Rename Modal ──────────────────────────────────────────────
function RenameModal({ visible, current, onClose, onSave }) {
  const [val, setVal] = useState(current);
  React.useEffect(() => setVal(current), [current]);
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={ren.backdrop}>
        <View style={ren.card}>
          <Text style={ren.title}>Rename Project</Text>
          <TextInput style={ren.input} value={val} onChangeText={setVal}
            autoFocus selectTextOnFocus />
          <View style={ren.row}>
            <TouchableOpacity style={ren.cancelBtn} onPress={onClose}>
              <Text style={ren.cancelTxt}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={ren.saveBtn}
              onPress={() => { onSave(val); onClose(); }}>
              <Text style={ren.saveTxt}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
const ren = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center', alignItems: 'center', padding: 24 },
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 24, width: '100%' },
  title: { fontSize: 18, fontWeight: '800', color: '#111', marginBottom: 16 },
  input: { borderWidth: 1.5, borderColor: '#ddd', borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 12, fontSize: 16, color: '#111',
    marginBottom: 20 },
  row: { flexDirection: 'row', gap: 10 },
  cancelBtn: { flex: 1, paddingVertical: 12, borderRadius: 50,
    backgroundColor: '#f5f5f5', alignItems: 'center' },
  cancelTxt: { fontSize: 15, color: '#555', fontWeight: '600' },
  saveBtn: { flex: 1, paddingVertical: 12, borderRadius: 50,
    backgroundColor: '#111', alignItems: 'center' },
  saveTxt: { fontSize: 15, color: '#fff', fontWeight: '700' },
});

// ── Task Sheet ────────────────────────────────────────────────
function TaskSheet({ project, visible, onClose, onToggle, onAddTask, onDeleteTask }) {
  const [newTask, setNewTask] = useState('');

  if (!project) return null;

  const handleAdd = () => {
    if (!newTask.trim()) return;
    onAddTask(project.key, newTask.trim());
    setNewTask('');
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={ts.overlay}>
        <View style={ts.sheet}>
          <View style={ts.handle} />
          <Text style={ts.title}>{project.title}</Text>

          <FlatList
            data={project.tasks}
            keyExtractor={(t) => t.key}
            style={{ maxHeight: 340 }}
            renderItem={({ item }) => (
              <View style={ts.row}>
                {/* Custom SVG checkbox */}
                <TouchableOpacity
                  style={ts.checkWrap}
                  onPress={() => onToggle(project.key, item.key)}>
                  {item.completed ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="11" fill="#6C63FF"/>
                      <path d="M7 12l3.5 3.5L17 8"
                        stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="11"
                        stroke="#ccc" strokeWidth="1.8" fill="transparent"/>
                    </svg>
                  )}
                </TouchableOpacity>

                <Text style={[ts.taskTxt, item.completed && ts.done]}>
                  {item.description}
                </Text>

                {/* Delete task button */}
                <TouchableOpacity
                  style={ts.deleteBtn}
                  onPress={() => onDeleteTask(project.key, item.key)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M18 6L6 18M6 6l12 12"
                      stroke="#ccc" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </TouchableOpacity>
              </View>
            )}
          />

          {/* Add task inline */}
          <View style={ts.addRow}>
            <View style={ts.addCheck}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="11" stroke="#ddd" strokeWidth="1.8" fill="transparent"/>
                <path d="M8 12h8M12 8v8" stroke="#ddd" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </View>
            <TextInput
              style={ts.addInput}
              placeholder="Add a task..."
              placeholderTextColor="#ccc"
              value={newTask}
              onChangeText={setNewTask}
              onSubmitEditing={handleAdd}
              returnKeyType="done"
            />
            {newTask.trim().length > 0 && (
              <TouchableOpacity style={ts.addConfirm} onPress={handleAdd}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12l5 5L19 7"
                    stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity style={ts.doneBtn} onPress={onClose}>
            <Text style={ts.doneTxt}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const ts = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 28,
    borderTopRightRadius: 28, padding: 24, paddingBottom: 36 },
  handle: { width: 40, height: 4, backgroundColor: '#ddd',
    borderRadius: 2, alignSelf: 'center', marginBottom: 16 },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 16, color: '#111' },
  row: { flexDirection: 'row', alignItems: 'center',
    paddingVertical: 8, gap: 12 },
  checkWrap: { width: 28, alignItems: 'center', justifyContent: 'center' },
  taskTxt: { fontSize: 15, color: '#222', flex: 1 },
  done: { textDecorationLine: 'line-through', textDecorationStyle: 'solid', color: '#bbb' },
  deleteBtn: { padding: 4, marginLeft: 4 },
  addRow: { flexDirection: 'row', alignItems: 'center',
    gap: 12, paddingVertical: 10,
    borderTopWidth: 1, borderTopColor: '#f0f0f0', marginTop: 4 },
  addCheck: { width: 28, alignItems: 'center', justifyContent: 'center' },
  addInput: { flex: 1, fontSize: 15, color: '#111', paddingVertical: 4 },
  addConfirm: { width: 30, height: 30, borderRadius: 15,
    backgroundColor: '#6C63FF', alignItems: 'center', justifyContent: 'center' },
  doneBtn: { marginTop: 16, backgroundColor: '#111', borderRadius: 50,
    paddingVertical: 14, alignItems: 'center' },
  doneTxt: { color: '#fff', fontWeight: '700', fontSize: 16 },
});

// ── Add Task Modal ────────────────────────────────────────────
function AddTaskModal({ visible, projects, onClose, onAdd, onAddProject }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [deadline, setDeadline] = useState('today');
  const [selProject, setSelProject] = useState('');
  const [addingProject, setAddingProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');

  React.useEffect(() => {
    if (projects.length > 0 && !selProject) setSelProject(projects[0].key);
  }, [projects]);

  // Keep selection valid if projects change
  React.useEffect(() => {
    if (selProject && !projects.find((p) => p.key === selProject)) {
      setSelProject(projects[0]?.key || '');
    }
  }, [projects]);

  const handleCreate = () => {
    if (!title.trim()) return;
    onAdd(selProject, title.trim(), desc.trim());
    setTitle('');
    setDesc('');
    onClose();
  };

  const handleAddProject = () => {
    if (!newProjectName.trim()) return;
    const newKey = onAddProject(newProjectName.trim());
    setSelProject(newKey);
    setNewProjectName('');
    setAddingProject(false);
  };

  // Gradient palettes to cycle through for new projects
  const PALETTE = [
    ['#a78bfa', '#7c3aed'],
    ['#f97316', '#ea580c'],
    ['#06b6d4', '#0891b2'],
    ['#84cc16', '#65a30d'],
    ['#f43f5e', '#be123c'],
  ];

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={atm.overlay}>
        <View style={atm.sheet}>
          <TouchableOpacity onPress={onClose} style={atm.xWrap}>
            <View style={atm.xCircle}><IconClose /></View>
          </TouchableOpacity>

          <Text style={atm.heading}>Adding Tasks</Text>

          <Text style={atm.label}>DEADLINE</Text>
          <View style={atm.pills}>
            {[
              { id: 'today', label: 'Today' },
              { id: 'tomorrow', label: 'Tomorrow' },
            ].map((d) => (
              <TouchableOpacity key={d.id}
                style={[atm.pill, deadline === d.id && atm.pillOn]}
                onPress={() => setDeadline(d.id)}>
                <Text style={[atm.pillTxt, deadline === d.id && atm.pillTxtOn]}>
                  {d.label}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={[atm.pill, deadline === 'pick' && atm.pillOn]}
              onPress={() => setDeadline('pick')}>
              <IconCalendar color={deadline === 'pick' ? '#fff' : '#888'} />
            </TouchableOpacity>
          </View>

          <View style={atm.iconRow}>
            <TouchableOpacity style={atm.iconBtn}><IconClock color="#888" /></TouchableOpacity>
            <TouchableOpacity style={atm.iconBtn}><IconBell color="#888" /></TouchableOpacity>
            <TouchableOpacity style={atm.iconBtn}><IconSliders color="#888" /></TouchableOpacity>
          </View>

          <View style={atm.divider} />

          <Text style={atm.label}>PROJECTS</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}
            style={{ marginBottom: 4 }}>

            {/* + button */}
            <TouchableOpacity
              style={[atm.newProj, addingProject && atm.newProjActive]}
              onPress={() => setAddingProject(!addingProject)}>
              <IconPlus color={addingProject ? '#fff' : '#555'} size={18} />
            </TouchableOpacity>

            {/* Existing project pills */}
            {projects.map((p) => (
              <TouchableOpacity key={p.key} onPress={() => setSelProject(p.key)}>
                <LinearGradient
                  colors={p.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[atm.projPill, selProject !== p.key && { opacity: 0.45 }]}>
                  <Text style={atm.projTxt}>{p.title}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Inline new project input — appears when + is tapped */}
          {addingProject && (
            <View style={atm.newProjRow}>
              <TextInput
                style={atm.newProjInput}
                placeholder="Project name..."
                placeholderTextColor="#bbb"
                value={newProjectName}
                onChangeText={setNewProjectName}
                autoFocus
                returnKeyType="done"
                onSubmitEditing={handleAddProject}
              />
              <TouchableOpacity style={atm.newProjConfirm} onPress={handleAddProject}>
                <Text style={atm.newProjConfirmTxt}>Add</Text>
              </TouchableOpacity>
              <TouchableOpacity style={atm.newProjCancel}
                onPress={() => { setAddingProject(false); setNewProjectName(''); }}>
                <IconClose />
              </TouchableOpacity>
            </View>
          )}

          <View style={atm.divider} />

          <Text style={atm.label}>TITLES</Text>
          <TextInput style={atm.input} placeholder="Task title"
            placeholderTextColor="#bbb" value={title} onChangeText={setTitle} />
          <TextInput style={[atm.input, { marginTop: 10 }]}
            placeholder="Description (optional)"
            placeholderTextColor="#bbb" value={desc} onChangeText={setDesc} />

          <TouchableOpacity style={atm.createBtn} onPress={handleCreate}>
            <Text style={atm.createTxt}>Create</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
const atm = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 28,
    borderTopRightRadius: 28, padding: 28, paddingBottom: 44 },
  xWrap: { marginBottom: 8 },
  xCircle: { width: 34, height: 34, borderRadius: 17, borderWidth: 1.5,
    borderColor: '#ccc', alignItems: 'center', justifyContent: 'center' },
  heading: { fontSize: 30, fontWeight: '900', color: '#111', marginBottom: 20 },
  label: { fontSize: 11, fontWeight: '700', color: '#999',
    letterSpacing: 1, marginBottom: 10 },
  pills: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  pill: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 50,
    borderWidth: 1.5, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
  pillOn: { backgroundColor: '#111', borderColor: '#111' },
  pillTxt: { fontSize: 15, color: '#333', fontWeight: '600' },
  pillTxtOn: { color: '#fff' },
  iconRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  iconBtn: { width: 44, height: 44, borderRadius: 22, borderWidth: 1.5,
    borderColor: '#eee', alignItems: 'center', justifyContent: 'center' },
  divider: { height: 1, backgroundColor: '#f0f0f0', marginBottom: 16 },
  newProj: { width: 44, height: 44, borderRadius: 22, borderWidth: 1.5,
    borderColor: '#ddd', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  projPill: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 50,
    marginRight: 10, alignItems: 'center', justifyContent: 'center' },
  projTxt: { color: '#fff', fontWeight: '700', fontSize: 14 },
  input: { borderWidth: 1.5, borderColor: '#eee', borderRadius: 50,
    paddingHorizontal: 20, paddingVertical: 12, fontSize: 15, color: '#111' },
  createBtn: { marginTop: 24, backgroundColor: '#111', borderRadius: 50,
    paddingVertical: 16, alignItems: 'center' },
  createTxt: { color: '#fff', fontWeight: '800', fontSize: 16 },
  newProjActive: { backgroundColor: '#111', borderColor: '#111' },
  newProjRow: { flexDirection: 'row', alignItems: 'center', gap: 8,
    marginTop: 10, marginBottom: 10 },
  newProjInput: { flex: 1, borderWidth: 1.5, borderColor: '#eee', borderRadius: 50,
    paddingHorizontal: 16, paddingVertical: 9, fontSize: 14, color: '#111' },
  newProjConfirm: { backgroundColor: '#111', borderRadius: 50,
    paddingHorizontal: 16, paddingVertical: 9 },
  newProjConfirmTxt: { color: '#fff', fontWeight: '700', fontSize: 13 },
  newProjCancel: { width: 34, height: 34, borderRadius: 17, borderWidth: 1.5,
    borderColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
});

// ── Main App ──────────────────────────────────────────────────
export default function App() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [taskSheetProject, setTaskSheetProject] = useState(null);
  const [addModal, setAddModal] = useState(false);
  const [actionSheetProject, setActionSheetProject] = useState(null);
  const [renameModal, setRenameModal] = useState(false);
  const [renameTarget, setRenameTarget] = useState(null); // ← store key separately

  const activeProject = projects.find((p) => p.key === taskSheetProject);
  const menuProject = projects.find((p) => p.key === renameTarget); // ← use renameTarget

  const toggleTask = (projectKey, taskKey) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.key !== projectKey
          ? p
          : {
              ...p,
              tasks: p.tasks.map((t) =>
                t.key !== taskKey ? t : { ...t, completed: !t.completed }
              ),
            }
      )
    );
  };

  const addTask = (projectKey, title, desc) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.key !== projectKey
          ? p
          : {
              ...p,
              tasks: [
                ...p.tasks,
                {
                  key: Date.now().toString(),
                  description: title + (desc ? ` — ${desc}` : ''),
                  completed: false,
                },
              ],
            }
      )
    );
  };

  const addProject = (name) => {
    const PALETTE = [
      ['#a78bfa', '#7c3aed', '#6d28d9'],
      ['#f97316', '#ea580c', '#c2410c'],
      ['#06b6d4', '#0891b2', '#0e7490'],
      ['#84cc16', '#65a30d', '#4d7c0f'],
      ['#f43f5e', '#be123c', '#9f1239'],
    ];
    const colors = PALETTE[projects.length % PALETTE.length];
    const newKey = Date.now().toString();
    setProjects((prev) => [
      ...prev,
      { key: newKey, title: name, gradient: colors, tasks: [] },
    ]);
    return newKey;
  };

  const deleteTask = (projectKey, taskKey) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.key !== projectKey
          ? p
          : { ...p, tasks: p.tasks.filter((t) => t.key !== taskKey) }
      )
    );
  };

  const renameProject = (newTitle) => {
    if (!newTitle.trim() || !renameTarget) return;
    setProjects((prev) =>
      prev.map((p) =>
        p.key !== renameTarget ? p : { ...p, title: newTitle.trim() }
      )
    );
  };

  const deleteProject = (key) => {
    setProjects((prev) => prev.filter((p) => p.key !== key));
    setActionSheetProject(null);
  };

  return (
    <SafeAreaView style={main.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1140" />

      <LinearGradient colors={['#1a1140', '#1f1560']} style={main.header}>
        <View style={main.avatar}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"
              stroke="white" strokeWidth="1.8"/>
            <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"
              stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </View>
        <View>
          <Text style={main.greeting}>Hi, Coca Ola</Text>
          <Text style={main.headerTitle}>Your Projects ({projects.length})</Text>
        </View>
      </LinearGradient>

      <FlatList
        data={projects}
        keyExtractor={(p) => p.key}
        contentContainerStyle={main.list}
        renderItem={({ item }) => (
          <ProjectCard
            project={item}
            onCardPress={() => setTaskSheetProject(item.key)}
            onMenuPress={() => setActionSheetProject(item.key)}
          />
        )}
      />

      <View style={main.nav}>
        <TouchableOpacity style={main.navBtn}><IconGear color="#888" /></TouchableOpacity>
        <TouchableOpacity style={main.fab} onPress={() => setAddModal(true)}>
          <IconPlus color="white" size={26} />
        </TouchableOpacity>
        <TouchableOpacity style={main.navBtn}><IconHome color="#888" /></TouchableOpacity>
      </View>

      <TaskSheet
        project={activeProject}
        visible={!!taskSheetProject}
        onClose={() => setTaskSheetProject(null)}
        onToggle={toggleTask}
        onAddTask={addTask}
        onDeleteTask={deleteTask}
      />

      <AddTaskModal
        visible={addModal}
        projects={projects}
        onClose={() => setAddModal(false)}
        onAdd={addTask}
        onAddProject={addProject}
      />

      <ActionSheet
        visible={!!actionSheetProject}
        onClose={() => setActionSheetProject(null)}
        onViewTasks={() => {
          setTaskSheetProject(actionSheetProject);
          setActionSheetProject(null);
        }}
        onRename={() => {
          const key = actionSheetProject; // ← capture before clearing
          setActionSheetProject(null);
          setRenameTarget(key);           // ← store in separate state
          setTimeout(() => setRenameModal(true), 300);
        }}
        onDelete={() => deleteProject(actionSheetProject)}
      />

      <RenameModal
        visible={renameModal}
        current={menuProject?.title || ''}
        onClose={() => {
          setRenameModal(false);
          setRenameTarget(null);
        }}
        onSave={(val) => {
          renameProject(val);
          setRenameModal(false);
          setRenameTarget(null);
        }}
      />
    </SafeAreaView>
  );
}

const main = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f0f0f5',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingHorizontal: 20, paddingVertical: 16 },
  avatar: { width: 46, height: 46, borderRadius: 23,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center' },
  greeting: { fontSize: 13, color: 'rgba(255,255,255,0.7)' },
  headerTitle: { fontSize: 20, fontWeight: '900', color: '#fff' },
  list: { padding: 16 },
  nav: { flexDirection: 'row', justifyContent: 'space-around',
    alignItems: 'center', paddingVertical: 14, backgroundColor: '#fff',
    borderTopWidth: 1, borderTopColor: '#eee' },
  navBtn: { padding: 10 },
  fab: { width: 54, height: 54, borderRadius: 27, backgroundColor: '#111',
    alignItems: 'center', justifyContent: 'center', elevation: 6,
    shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 } },
});
