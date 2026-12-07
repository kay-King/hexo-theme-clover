'use strict';
// Clover（2019）模板里用了 lodash 的 _（nav/archive/category/footer），
// Hexo 7 不再往模板作用域里注入 _，用 template_locals 过滤器补上，主题文件本身不用改。
var _ = require('lodash');
hexo.extend.filter.register('template_locals', function(locals) {
  locals._ = _;
  return locals;
});
