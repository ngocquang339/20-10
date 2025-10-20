document.addEventListener('DOMContentLoaded', () => {

    // ======================================================================
    // PHẦN 1: LOGIC ĐIỀU KHIỂN CÁC MÀN HÌNH VÀ HIỆU ỨNG
    // ======================================================================

    // Lấy các element của cả 3 màn hình
    const nameGateScreen = document.getElementById('name-gate-screen');
    const introScreen = document.getElementById('intro-screen');
    const mainContent = document.getElementById('main-content');

    // Lấy các element tương tác
    const gateForm = document.getElementById('gate-form');
    const gateNameInput = document.getElementById('gate-name-input');
    
    const envelope = document.querySelector('.envelope');
    const cardInitialContent = document.querySelector('.card-content-initial');
    const cardPoem = document.getElementById('card-poem');
    const aboveCardMessage = document.getElementById('above-card-message');
    const nameForm = document.getElementById('name-form');
    const nameInput = document.getElementById('name-input');
    const cardTitle = document.getElementById('card-title');
    const cardSubtitle = document.getElementById('card-subtitle');

    let userDisplayName = ""; // Biến để lưu tên người dùng
    var correctName = "";

    // ======================================================================
    // ⭐️⭐️⭐️ TÙY CHỈNH CÂU THẦN CHÚ VÀ ĐOẠN VĂN Ở ĐÂY ⭐️⭐️⭐️
    // ======================================================================
    const SECRET_NAME = "con trai yêu"; 
    const POEM_TEXT = "Nhân ngày 20/10, con chúc mẹ luôn khỏe mạnh, vui vẻ và hạnh phúc. Cảm ơn mẹ đã luôn là hậu phương vững chắc cho con suốt thời gian qua. Hy vọng món quà nhỏ này sẽ mang đến thật nhiều niềm vui cho mẹ. Con yêu mẹ!";
    // ======================================================================


    // --- HIỆU ỨNG TRÁI TIM RƠI ---
    let heartInterval;
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.textContent = '♥';
        document.body.appendChild(heart);

        const size = Math.random() * 20 + 10;
        heart.style.fontSize = `${size}px`;
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.animationDuration = `${Math.random() * 5 + 8}s`;
        heart.style.animationDelay = `${Math.random() * -9}s`;
        heart.style.setProperty('--final-rotation', `${Math.random() * 720 - 360}deg`);
        
        heart.addEventListener('animationend', () => {
            heart.remove();
        });
    }

    let canCreateTrail = true; // Biến cờ để kiểm soát tốc độ tạo ảnh

    document.body.addEventListener('mousemove', (event) => {
        if (!canCreateTrail) return;

        canCreateTrail = false;

        setTimeout(() => {
            canCreateTrail = true;
        }, 150); // Mật độ dấu chân, 50ms tạo 1 ảnh

        // Tạo element ảnh mới
        const trail = document.createElement('img');
        
        // ⭐️ THAY ĐỔI ẢNH CỦA BẠN Ở ĐÂY
        trail.src = 'images/heart.png'; // Hãy chắc chắn bạn có ảnh tên là trail.png trong thư mục images

        trail.classList.add('mouse-trail'); // Gán class CSS
        document.body.appendChild(trail); // Thêm ảnh vào trang

        // Đặt vị trí của ảnh ngay tại con trỏ chuột
        trail.style.left = event.clientX + 'px';
        trail.style.top = event.clientY + 'px';

        // Tự động xóa ảnh khỏi HTML sau khi hiệu ứng kết thúc
        trail.addEventListener('animationend', () => {
            trail.remove();
        });
    });
    
    heartInterval = setInterval(createHeart, 200);


    // --- XỬ LÝ SỰ KIỆN ---
    // Màn hình 1: Nhập tên chào mừng
    gateForm.addEventListener('submit', (event) => {
        event.preventDefault();
        userDisplayName = gateNameInput.value.trim();
        // Tên cần nhập đúng ở màn hình đầu tiên
        if (userDisplayName) {
            // Chuyển sang màn hình 2 (phong bì)
            nameGateScreen.classList.remove('visible');
            nameGateScreen.classList.add('hidden');
            introScreen.classList.remove('hidden');
            introScreen.classList.add('visible');
            
            // Cá nhân hóa lời chào trên thiệp
            cardTitle.textContent = `Gửi tặng mẹ iu`;
            cardSubtitle.textContent = `...một món quà nhỏ.Mẹ hãy nhập câu thần chú để mở nhé:`;

            // Tự động mở phong bì sau 1 giây
            setTimeout(() => {
                envelope.classList.add('open');
            }, 1000);
        }
        else {
            gateNameInput.style.border = '2px solid red';
            gateNameInput.value = '';
            gateNameInput.placeholder = 'Ngày bố mẹ cưới nhau (dd/mm/yyyy)';
        }
    });

    // Màn hình 2: Nhập tên bí mật (câu thần chú)
    nameForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const enteredName = nameInput.value.trim().toLowerCase();
    const correctNameNormalized = SECRET_NAME.trim().toLowerCase();

    if (enteredName === correctNameNormalized) {
        // ---- BẮT ĐẦU LUỒNG HIỆU ỨNG MỚI ----

        // 1. Làm mờ và ẩn nội dung cũ của thiệp (form, chữ cũ)
        cardInitialContent.style.opacity = '0';

        // 2. Chờ 0.5s cho nội dung cũ mờ đi
        setTimeout(() => {
            cardInitialContent.style.display = 'none'; // Ẩn hẳn đi

            // 3. Hiển thị thông báo "Đúng là bé iu..." ở trên
            aboveCardMessage.textContent = 'Chuẩn bị nhận quà nhé mẹ iuu!';
            aboveCardMessage.classList.remove('hidden');
            aboveCardMessage.style.opacity = '1';

            // 4. Chờ 2 giây để đọc thông báo
            setTimeout(() => {
                // 5. Làm mờ thông báo đi
                aboveCardMessage.style.opacity = '0';

                // 6. Chờ 0.5s cho thông báo mờ đi rồi bắt đầu typewriter
                setTimeout(() => {
                    // 7. Bắt đầu hiệu ứng typewriter cho đoạn văn mới
                    cardPoem.classList.remove('hidden');
                    const words = POEM_TEXT.split(' ');
                    words.forEach((word, index) => {
                        const wordSpan = document.createElement('span');
                        wordSpan.innerHTML = word + '&nbsp;';
                        wordSpan.classList.add('word');

                        // Tốc độ hiện chữ (0.25s mỗi từ)
                        wordSpan.style.animationDelay = `${index * 0.25}s`; 
                        cardPoem.appendChild(wordSpan);
                    });

                    // 8. Chờ hiệu ứng chữ chạy xong rồi mới chuyển sang màn hình chính
                    const totalAnimationTime = words.length * 250 + 4000; // Tổng thời gian animation + 4s chờ để đọc
                    setTimeout(() => {
                        clearInterval(heartInterval);
                        introScreen.classList.remove('visible');
                        introScreen.classList.add('hidden');
                        mainContent.classList.remove('hidden');
                        mainContent.classList.add('visible');
                        document.body.style.overflow = 'auto';
                        bgMusic.play().catch(e => console.log("User interaction needed for music."));
                    }, totalAnimationTime);

                }, 500); // Thời gian chờ cho thông báo mờ đi

            }, 2000); // Thời gian hiển thị thông báo

        }, 500); // Thời gian chờ cho nội dung cũ mờ đi

    } else {
        // Nếu nhập sai
        nameInput.style.border = '2px solid red';
        nameInput.value = '';
        nameInput.placeholder = 'Sai thần chú ròiii';
    }
});
    // ======================================================================
    // PHẦN 3: LOGIC CHO NỘI DUNG CHÍNH
    // ======================================================================
    const photoGrid = document.querySelector('.photo-grid');
    const toggleMusicBtn = document.getElementById('toggle-music');
    const bgMusic = document.getElementById('bg-music');

    const photoData = [
        { image: 'images/z7135688832310_379731679c2a07c17e7665dcab5bb2c5.jpg',
            popupImage: 'images/z7137133626429_79a33e1b0859edc448b363c248691ad2.jpg',
            wish: "Chúc mừng mẹ ngày 20/10, người phụ nữ tuyệt vời nhất của con. Cảm ơn mẹ đã sinh ra con và luôn là ánh sáng soi đường cho con.", 
            popupWish: "Dù phải sống xa nhà, nhưng trái tim con chưa luôn luôn nghĩ về gia đình, bố mẹ. Mỗi ngày, nỗi nhớ mẹ, nhớ bố chính là động lực lớn nhất để con cố gắng, mong sớm đến ngày được về thăm mẹ. Khoảng cách này chỉ càng làm con nhận ra rằng, tình yêu thương của mẹ là sức mạnh to lớn nhất giúp con vượt qua mọi khó khăn. Con yêu mẹ rất nhiều!"
        },
        { image: 'images/z7135676064007_77837a9e5772a87692b702d68b3852bb.jpg',
            popupImage: 'images/z7137140880320_c6d692503c7b2fd4da64c5f2e0843d18.jpg', 
            wish: "Với con, ngày nào có mẹ ở bên cạnh cũng là một ngày đặc biệt. Chúc mẹ yêu của con một ngày 20/10 thật nhiều niềm vui và hạnh phúc nhé.",
            popupWish: "Càng trưởng thành, con càng cảm nhận sâu sắc hơn tình yêu thương và sự hy sinh của mẹ lớn lao đến nhường nào. Mẹ đã mang con đến cuộc đời này và khiến cho cuộc sống của con luôn tươi đẹp và đầy ý nghĩa. Mỗi khi nghĩ về mẹ, lòng con lại ngập tràn một cảm giác ấm áp và bình yên. Cảm ơn mẹ vì đã luôn là mẹ của con, người phụ nữ tuyệt vời nhất trên thế giới này." // Lời chúc dài 
        },
        { image: 'images/z7135669951406_66d2048908ead10915047c6848a3b897.jpg',
            popupImage: 'images/z7137136355307_2b397835b5de88587f91bedc1b57a34e.jpg', 
            wish: "Cảm ơn mẹ đã luôn ở bên cạnh, an ủi con mỗi khi con buồn và là chỗ dựa vững chắc cho con mỗi khi con mệt mỏi nhất.", 
            popupWish: "Nhiều khi chẳng cần gì cầu kỳ cả, chỉ cần được ở bên cạnh mẹ là con đã thấy lòng mình bình yên và nhẹ nhàng hơn hẳn. Con thấy mình thật may mắn vì ở bên mẹ, con luôn được là chính mình một cách thoải mái nhất. Cảm ơn mẹ vì đã luôn là một người mẹ tuyệt vời của con. Con thương mẹ nhiều." // Lời chúc dài
        },
        { image: 'images/z7135689829553_712849bf925f1cd597b11622e80a8446.jpg',
            popupImage: 'images/z7137138050770_f2db17665a2658402940ea087a4a7fe5.jpg', 
            wish: "Con chỉ mong cuộc đời sẽ luôn đối xử thật dịu dàng với mẹ, mong mẹ của con luôn khỏe mạnh, bình an và giữ mãi nụ cười rạng rỡ như thế này nhé.",
            popupWish: "Mẹ không chỉ dạy con những bài học đầu đời, mà còn dạy con cách để trở nên kiên nhẫn, biết yêu thương và nhìn mọi thứ một cách tích cực. Con của ngày hôm nay có được, phần lớn là nhờ sự hy sinh và dạy dỗ của mẹ. Cảm ơn mẹ, người thầy vĩ đại và là món quà vô giá của cuộc đời con." // Lời chúc dài
         }
    ];

    photoData.forEach((data, index) => {
        const box = document.createElement('div');
        box.classList.add('photo-box');
        box.style.animationDelay = `${index * 0.2}s`;
        box.setAttribute('data-index', index);
        box.innerHTML = `<div class="photo-container"><img src="${data.image}" alt="Ảnh ${index + 1}"></div><div class="wish-text"><p>${data.wish}</p></div>`;
        photoGrid.appendChild(box);
    });

    const wishPopup = document.getElementById('wish-popup');
const popupWishText = document.getElementById('popup-wish-text');
const popupCloseBtn = document.getElementById('popup-close-btn');
const popupImage = document.getElementById('popup-image'); // 🎨 Lấy thẻ img trong pop-up
const allPhotoBoxes = document.querySelectorAll('.photo-box');

// Mở pop-up khi click vào box ảnh
allPhotoBoxes.forEach(box => {
    box.addEventListener('click', () => {
        const index = box.getAttribute('data-index');
        
        // Cập nhật lời chúc dài
        popupWishText.textContent = photoData[index].popupWish;
        
        // 🎨 Cập nhật ảnh cho pop-up
        popupImage.src = photoData[index].popupImage;
        
        // Hiển thị pop-up
        wishPopup.classList.add('visible');
        wishPopup.classList.remove('hidden');
    });
});

    // Đóng pop-up khi nhấn nút X
    popupCloseBtn.addEventListener('click', () => {
        wishPopup.classList.add('hidden');
        wishPopup.classList.remove('visible');
    });

    // Đóng pop-up khi nhấn ra ngoài nền mờ
    wishPopup.addEventListener('click', (event) => {
        if (event.target === wishPopup) {
            wishPopup.classList.add('hidden');
            
        }
    });

    let isPlaying = false;
    toggleMusicBtn.addEventListener('click', () => {
        if (isPlaying) { bgMusic.pause(); } else { bgMusic.play(); }
    });
    bgMusic.addEventListener('play', () => { isPlaying = true; toggleMusicBtn.textContent = '🎵'; });
    bgMusic.addEventListener('pause', () => { isPlaying = false; toggleMusicBtn.textContent = '🔇'; });
});