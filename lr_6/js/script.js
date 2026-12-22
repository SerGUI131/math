if (typeof VK !== 'undefined') {
  VK.init({ apiId: 7794785, onlyWidgets: true });

  if (document.getElementById('vk_comments')) {
    VK.Widgets.Comments("vk_comments", { limit: 5, attach: "*" });
  }
}

