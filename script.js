    const CHATS = [
      { id: 1, name: "Aisha Khan", msg: "Sent the new mockups 🎨", time: "09:41", unread: 2, online: true, group: false, c: "linear-gradient(135deg,#f472b6,#fb7185)", typing: false },
      { id: 2, name: "Design Team", msg: "Rohan: Build passed ✅", time: "09:12", unread: 5, online: false, group: true, c: "linear-gradient(135deg,#8b5cf6,#22d3ee)", typing: false },
      { id: 3, name: "Rohan Mehta", msg: "Are you free at 4?", time: "Yesterday", unread: 0, online: true, group: false, c: "linear-gradient(135deg,#38bdf8,#6366f1)", typing: true },
      { id: 4, name: "Launch Crew", msg: "Mira: Let's ship on Friday", time: "Mon", unread: 0, online: false, group: true, c: "linear-gradient(135deg,#34d399,#06b6d4)", typing: false },
      { id: 5, name: "Elena Rossi", msg: "Thanks, that helped a lot!", time: "Sun", unread: 1, online: false, group: false, c: "linear-gradient(135deg,#facc15,#f97316)", typing: false },
      { id: 6, name: "Tom Becker", msg: "Let's catch up soon", time: "Sat", unread: 0, online: false, group: false, c: "linear-gradient(135deg,#a78bfa,#4f46e5)", typing: false },
    ];
    let filter = "all", query = "", activeId = null;
    const list = document.getElementById("list");
    const $ = id => document.getElementById(id);
    const initials = n => n.split(" ").map(w => w[0]).join("").slice(0, 2);

    function render() {
      const items = CHATS.filter(c =>
        (filter === "all" || (filter === "unread" && c.unread > 0) || (filter === "groups" && c.group)) &&
        c.name.toLowerCase().includes(query));
      $("empty").classList.toggle("show", !items.length);
      list.innerHTML = items.map((c, i) => `
        <div class="chat ${c.unread ? "" : "read"} ${c.id === activeId ? "active" : ""}" data-id="${c.id}" style="--d:${i * .05}s">
          <div class="avatar ${c.online ? "online" : ""}" style="background:${c.c}">${c.group ? "👥" : initials(c.name)}</div>
          <div class="info">
            <div class="top"><span class="name">${c.name}</span><span class="time">${c.time}</span></div>
            <div class="preview ${c.typing ? "typing" : ""}">${c.typing ? `typing<span class="dots"><span>.</span><span>.</span><span>.</span></span>` : c.msg}</div>
          </div>
          ${c.unread ? `<span class="badge">${c.unread}</span>` : ""}
        </div>`).join("");
    }

    list.addEventListener("click", e => {
      const row = e.target.closest(".chat"); if (!row) return;
      const c = CHATS.find(x => x.id === +row.dataset.id);
      activeId = c.id; c.unread = 0;
      render();
    });
    $("tabs").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      filter = b.dataset.f;
      $("tabs").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      render();
    });
    $("q").addEventListener("input", e => { query = e.target.value.trim().toLowerCase(); render(); });
    $("new").addEventListener("click", () => {
      const id = CHATS.length + 1;
      CHATS.unshift({ id, name: "New chat " + id, msg: "Say hello 👋", time: "Now", unread: 0, online: true, group: false, c: "linear-gradient(135deg,#22d3ee,#8b5cf6)", typing: false });
      render();
    });

    render();
  
