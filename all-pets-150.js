document.getElementById('allPets150').onclick = async function () {
    try {
      await fetch('https://menu.pxi-fusion.com/Main/initialize-prodigy.js').then(r => r.text()).then(t => eval(t));
      
      const result = await swal.fire({
        title: 'Are you sure?',
        text: "Are you sure you want to set all your pets to level 150 this will erase all your current pet data and replace it with the new one",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, do it!'
      });

      if (result.isConfirmed) {
        try {
            // Random integer between min and max
            function randomIntFromInterval(min, max) {
                return Math.floor(Math.random() * (max - min + 1) + min);
            }

            // Calculate pet HP based on level and pet game data
            function getHpFromPet(level, petGameData) {
                const statValue = petGameData.data.statHealth;
                const level1Hp = (500 / 1.25) * Math.pow(Math.pow(1.25, 0.25), statValue - 1);
                const hpInc = (100 / 1.25) * Math.pow(Math.pow(1.25, 0.25), statValue - 1);
                return Math.ceil(level1Hp + (level - 1) * hpInc);
            }

            // Calculate XP based on level
            function getXP(level) {
                if (level === 1) return 0;
                if (level === 2) return 10;
                const offsetLevel = level - 2;
                const xpConstant = 1.042;
                return Math.round((((1 - Math.pow(xpConstant, offsetLevel)) / (1 - xpConstant)) * 20) + 10);
            }

            // Clear existing pets using the same method as Clear Pets
            function clearPets() {
                _.prodigy.kennel.data.length = 0;
            }

            // Add all pets to player's kennel at level 150
            function getAllPets150(gameData, player) {
                // Clear existing pets first
                clearPets();
                
                const level = 150;
                const xp = getXP(level);
                const pets = gameData.pet;

                pets.forEach(pet => {
                    player.kennel.addPet(
                        pet.data.member === 0 ? pet.ID : pet.ID.toString(),
                        getHpFromPet(level, pet),
                        xp,
                        level
                    );
                });

                player.kennel._encounterInfo._data.pets = pets.map(pet => ({
                    firstSeenDate: Date.now() - randomIntFromInterval(20000, 120000),
                    ID: pet.ID,
                    timesBattled: 1,
                    timesRescued: 1,
                    rescueAttempts: 1
                }));
            }

            const player = Boot.prototype.game._state._current.user.source;
            const gameData = Boot.prototype.game._state._states.get("Boot")._gameData;

            getAllPets150(gameData, player);
            console.log("All pets added successfully at level 150!");
            
            swal.fire("Success", "Done! All your pets have been set to level 150", "success").then(() => {
                swal.fire({
                    icon: "warning",
                    title: "Important Notice",
                    text: "Please leave prodigy open for around 2 minutes for all the pets to be added",
                    confirmButtonText: "OK"
                });
            });
        } catch (error) {
            console.error("Error:", error);
            swal.fire("Error", "Failed to add pets", "error");
        }
      }
    } catch (e) {
      console.error("All Pets 150 Error:", e);
      swal.fire("Error", "An unexpected error occurred.", "error");
    }
  };
