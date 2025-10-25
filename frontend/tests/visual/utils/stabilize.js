exports.disableAnimations = async (page) => {
  await page.addStyleTag({
    content:
      '*{animation:none!important;transition:none!important;caret-color:transparent!important}',
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
};


