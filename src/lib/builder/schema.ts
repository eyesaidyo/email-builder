export const createEmptyDesign = () => ({
  id: `design_${Date.now()}`,
  subject: '',
  preheader: '',
  globalStyle: {
    backgroundColor: '#ffffff',
    contentWidth: '600px'
  },
  sections: []
});

