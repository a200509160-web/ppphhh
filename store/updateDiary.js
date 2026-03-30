const initialDiaries = [
  {
    id: "1",
    title: "美好的早晨",
    content: "...",
    date: "...",
    image: null, 
  },
 
];

const useDiaryStore = create((set) => ({
  diaries: initialDiaries,
  updateDiary: (id, title, content, image) => set((state) => ({
    diaries: state.diaries.map(diary => 
      diary.id === id 
        ? { ...diary, title, content, image }
        : diary
    )
  })),
}));