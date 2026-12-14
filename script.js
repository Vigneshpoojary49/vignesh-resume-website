$(function () {
  $('#year').text(new Date().getFullYear());
  $('.menu-toggle').on('click', function () {
    $('.nav').toggleClass('open');
  });
  $('#printBtn').on('click', function () {
    window.print();
  });
  $('#contactForm').on('submit', function (event) {
    event.preventDefault();
    const name = $('#name').val().trim();
    const email = $('#email').val().trim();
    const message = $('#message').val().trim();
    const subject = encodeURIComponent('Website enquiry from ' + name);
    const body = encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message);
    $('#formStatus').text('Opening your email application...');
    window.location.href = 'mailto:vigneshpoojary49@gmail.com?subject=' + subject + '&body=' + body;
  });
});
async function printCompleteProfile() {
    try {
        const pages = ["resume.html", "biodata.html"];

        const documents = await Promise.all(
            pages.map(async (page) => {
                const response = await fetch(page);

                if (!response.ok) {
                    throw new Error("Could not load " + page);
                }

                const html = await response.text();
                const parser = new DOMParser();
                const doc = parser.parseFromString(html, "text/html");

                // Get the main page content
                const content =
                    doc.querySelector("main") ||
                    doc.querySelector(".container") ||
                    doc.body;

                // Remove navigation and interactive buttons
                content.querySelectorAll(
                    "nav, header, footer, button, script"
                ).forEach(element => element.remove());

                return content.innerHTML;
            })
        );

        const printWindow = window.open("", "_blank");

        if (!printWindow) {
            alert("Please allow pop-ups to print your documents.");
            return;
        }

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Vignesh Poojary - Resume and Bio-data</title>
                <link rel="stylesheet" href="style.css">

                <style>
                    body {
                        background: white;
                        color: black;
                        padding: 25px;
                    }

                    .print-section {
                        page-break-after: always;
                    }

                    .print-section:last-child {
                        page-break-after: auto;
                    }

                    @media print {
                        body {
                            padding: 0;
                        }

                        .print-section {
                            page-break-after: always;
                        }
                    }
                </style>
            </head>

            <body>
                <section class="print-section">
                    ${documents[0]}
                </section>

                <section class="print-section">
                    ${documents[1]}
                </section>
            </body>
            </html>
        `);

        printWindow.document.close();

        printWindow.onload = () => {
            printWindow.focus();
            printWindow.print();
        };

    } catch (error) {
        alert("Unable to prepare the complete document: " + error.message);
    }
}