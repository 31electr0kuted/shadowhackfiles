document.getElementById("add-gems").addEventListener("click", async () => {
  try {
    // Initialize player
    let player = Boot.prototype.game._state._current.user.source;

    // Add gems
    [3, 4, 10, 11, 17].forEach(t => {
      let item = player.backpack.data.key.find(e => e.ID === t);
      if (item) {
        item.N += 1;
      } else {
        player.backpack.data.key.push({ ID: t, N: 1 });
      }
    });

    // Update player state
    player.appearance.updated = true;
    player.updated = true;
    player.saveEnabled = true;
    player.forceSaveCharacter();
    player.appearanceChanged = true;
    player.backpack.updated = true;

    // SweetAlert success
    Swal.fire({
      icon: "success",
      title: "Success!",
      text: "Added Gems",
      confirmButtonColor: "#3085d6"
    });

  } catch (err) {
    // SweetAlert error
    Swal.fire({
      icon: "error",
      title: "Error!",
      text: "Something went wrong while adding gems",
      footer: `<code>${err.message}</code>`,
      confirmButtonColor: "#d33"
    });
  }
});
