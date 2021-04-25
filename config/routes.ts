export default [
  {
    path: '/',
    component: '../layouts/BlankLayout',
    routes: [
      {
        path: '/user',
        component: '../layouts/UserLayout',
        routes: [
          {
            name: 'login',
            path: '/user/login',
            component: './User/login',
          },
        ],
      },
      {
        path: '/',
        component: '../layouts/SecurityLayout',
        routes: [
          {
            path: '/',
            component: '../layouts/BasicLayout',
            authority: ['admin', 'user'],
            routes: [
              {
                path: '/',
                redirect: '/home',
                authority: ['admin', 'user'],
              },
              {
                name: 'Home',
                icon: 'Home',
                path: '/home',
                component: './Home',
                authority: ['admin', 'user'],
              },
              {
                path: '/sensors',
                name: 'Hardware & Sensors',
                icon: 'wifi',
                component: './Sensors',
                authority: ['admin', 'user'],
              },
              {
                path: '/waterScheduels',
                name: 'Watering Scheduels',
                icon: 'schedule',
                component: './WaterScheduels',
                authority: ['admin', 'user'],
              },
              {
                path: '/zones',
                name: 'Zones',
                icon: 'table',
                component: './Zones',
                authority: ['admin', 'user'],
              },
              {
                path: '/workorders',
                name: 'Work Orders',
                icon: 'form',
                component: './Workorders',
                authority: ['admin', 'user'],
              },
              {
                path: '/pi',
                name: 'Evn Sensor & Camera',
                icon: 'camera',
                component: './Pi',
                authority: ['admin', 'user'],
              },
              {
                path: '/reports',
                name: 'Reports',
                icon: 'file-text',
                component: './Reports',
                authority: ['admin', 'user'],
              },
              // {
              //   path: '/settings',
              //   name: 'Settings',
              //   icon: 'setting',
              //   component: './Settings',
              // },
              // {
              //   path: '/welcome',
              //   name: 'welcome',
              //   icon: 'smile',
              //   component: './Welcome',
              // },
              {
                path: '/superAdmin',
                name: 'SuperAdmin',
                icon: 'crown',
                component: './Admin/SuperAdmin',
                authority: ['admin', 'user'],
              },
              // {
              //   name: 'list.table-list',
              //   icon: 'table',
              //   path: '/list',
              //   component: './TableList',
              // },
              {
                component: './404',
              },
            ],
          },
          {
            component: './404',
          },
        ],
      },
    ],
  },
  {
    component: './404',
  },
];
