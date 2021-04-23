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
              },
              {
                name: 'Home',
                icon: 'Home',
                path: '/home',
                component: './Home',
              },
              {
                path: '/sensors',
                name: 'Hardware & Sensors',
                icon: 'wifi',
                component: './Sensors',
              },
              {
                path: '/waterScheduels',
                name: 'Watering Scheduels',
                icon: 'schedule',
                component: './WaterScheduels',
              },
              {
                path: '/zones',
                name: 'Zones',
                icon: 'table',
                component: './Zones',
              },
              {
                path: '/workorders',
                name: 'Work Orders',
                icon: 'form',
                component: './Workorders',
              },
              {
                path: '/pi',
                name: 'Evn Sensor & Camera',
                icon: 'camera',
                component: './Pi',
              },
              {
                path: '/reports',
                name: 'Reports',
                icon: 'file-text',
                component: './Reports',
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
              // {
              //   path: '/admin',
              //   name: 'admin',
              //   icon: 'crown',
              //   component: './Admin',
              //   authority: ['admin'],
              //   routes: [
              //     {
              //       path: '/admin/sub-page',
              //       name: 'sub-page',
              //       icon: 'smile',
              //       component: './Welcome',
              //       authority: ['admin'],
              //     },
              //   ],
              // },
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
