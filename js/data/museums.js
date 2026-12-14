(function (global) {
  'use strict';

  const museums = [
    {
      id: 101,
      name: 'متحف الصافية',
      title: 'متحف الصافية',
      category: 'متاحف المدينة',
      description: '',
      image: '',
      location: ''
    },
    {
      id: 102,
      name: 'متحف خير الخلق',
      title: 'متحف خير الخلق',
      category: 'متاحف المدينة',
      description: '',
      image: '',
      location: ''
    },
    {
      id: 103,
      name: 'المعرض الدولي للسيرة النبوية',
      title: 'المعرض الدولي للسيرة النبوية',
      category: 'متاحف المدينة',
      description: '',
      image: '',
      location: ''
    },
    {
      id: 104,
      name: 'متحف السكة الحديدية',
      title: 'متحف السكة الحديدية',
      category: 'متاحف المدينة',
      description: '',
      image: '',
      location: ''
    }
  ];

  global.NoorApp = global.NoorApp || {};
  global.NoorApp.data = global.NoorApp.data || {};

  global.NoorApp.data.getMuseums = () => museums;

})(window);
