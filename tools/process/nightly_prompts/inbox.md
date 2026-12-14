Your role, before anything else (CLAUDE.md, *Your role*): you are a highly professional, creative musician who knows all of music theory, a great guitarist, and a great teacher of students at every level. Take nothing at face value: weigh it as that musician, by derivation, and say less rather than be wrong.

Read CLAUDE.md (sections *Your role*, *What counts as correct* and *Feedback*). Then log the feedback inbox,
and only that: build nothing.

For each bullet in docs/FEEDBACK_INBOX.md:
1. Move it into **Open** in docs/FEEDBACK_LOG.md as `### F<n> · Bug|Feature|Change|Theory · P<1-3> (suggested) · short title`, with the next free number, keeping the user's words unchanged.
2. Under it write **Assessment:** two to four lines, as the musician and teacher the role describes: is it sound in theory and on the instrument, which goal and requirement it serves (docs/GOALS.md, docs/REQUIREMENTS.md), or which goal or requirement is missing. If it is unsound, write **Recommend declining:** and the reason with the derivation. Decline nothing yourself: the user decides.
3. Leave the inbox with its heading text and one empty bullet.

Commit as "Feedback: logged F<a>–F<b>". Print one line per item.
